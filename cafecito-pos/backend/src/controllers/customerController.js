import Customer from "../models/customer.js";
import { mapCustomer } from "../utils/customer.mapper.js";

const normalizePhoneOrEmail = (value) => {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  if (isEmail) {
    return trimmed.toLowerCase();
  }
  return trimmed.replace(/[^\d+]/g, "");
};

export async function getCustomers(req, res, next) {
  try {
    const { q = "", page = "1", limit = "20" } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    if (q.trim()) {
      filter.$or = [
        {
          name: {
            $regex: q.trim(),
            $options: "i",
          },
        },
        {
          phoneOrEmail: {
            $regex: q.trim(),
            $options: "i",
          },
        },
      ];
    }

    const [customers, total] = await Promise.all([
      Customer.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber)
        .lean(),

      Customer.countDocuments(filter),
    ]);

    return res.status(200).json({
      data: customers.map(mapCustomer),
      total,
      page: pageNumber,
      limit: limitNumber,
    });
  } catch (error) {
    next(error);
  }
}

export async function getCustomerById(req, res, next) {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id).lean();

    if (!customer) {
      return res.status(404).json({
        error: "Customer not found",
        id,
      });
    }

    return res.status(200).json(
      mapCustomer(customer)
    );
  } catch (error) {
    next(error);
  }
}

export async function createCustomer(req, res, next) {
  try {
    const { name , phoneOrEmail } = req.body;

    const normalizedPhoneOrEmail =
    normalizePhoneOrEmail(phoneOrEmail);

    const existingCustomer =
    await Customer.findOne({
      phoneOrEmail: normalizedPhoneOrEmail,
    }).lean();

    if (existingCustomer) {
      return res.status(200).json({
        ...mapCustomer(existingCustomer),
        message:
          "Customer already exists, returning existing record",
      });
    }

    const customer = await Customer.create({
      name: name.trim(),
      phoneOrEmail: normalizedPhoneOrEmail,
    });

    return res.status(201).json(
      mapCustomer(customer)
    );
  } catch (error) {
    next(error);
  }
}

export async function updateCustomer(req, res, next) {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        error: "Customer not found",
        id,
      });
    }

    const { name, phoneOrEmail } = req.body;

    if (phoneOrEmail !== undefined) {
      const normalizedPhoneOrEmail = phoneOrEmail.trim().toLowerCase();

      const existingCustomer =
        await Customer.findOne({
          phoneOrEmail: normalizedPhoneOrEmail,
          _id: { $ne: id },
        });

      if (existingCustomer) {
        return res.status(400).json({
          error: "Customer already exists",
          details: [
            {
              field: "phoneOrEmail",
              message: "A customer with this email or phone already exists",
              existingCustomerId: existingCustomer._id.toString(),
            },
          ],
        });
      }

      customer.phoneOrEmail = normalizedPhoneOrEmail;
    }

    if (name !== undefined) {
      customer.name = name.trim();
    }

    await customer.save();

    return res.status(200).json(
      mapCustomer(customer)
    );
  } catch (error) {
    next(error);
  }
}

export async function deleteCustomer(req, res, next) {
  try {
    const { id } = req.params;

    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return res.status(404).json({
        error: "Customer not found",
        id,
      });
    }

    return res.status(200).json({
      message: "Customer deleted successfully",
      id,
    });
  } catch (error) {
    next(error);
  }
}