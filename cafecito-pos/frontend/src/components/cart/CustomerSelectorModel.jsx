import { useEffect, useState } from "react";
import {
  getCustomers,
  createCustomer,
} from "../../services/customerService";
import Button from "../common/Button/Button";
import Input from "../common/Input/Input";
import Loading from "../common/Loading/Loading";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import "./CustomerSelectorModel.css";

export default function CustomerSelectorModal({
  isOpen,
  onClose,
  onSelect,
}) {
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCustomer, setNewCustomer] =
    useState({
      name: "",
      phoneOrEmail: "",
    });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    loadCustomers();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {return;}

    const timeout = setTimeout(() => {
      loadCustomers(search);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, isOpen]);

  const loadCustomers = async (query = "") =>{
    try {
      setLoading(true);
      setError("");

      const response =
        await getCustomers({
          q: query,
          page: 1,
          limit: 20,
        });

      setCustomers(response.data || []);
    } catch (error) {
      console.error(error);

      setError(
        "Unable to load customers"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCustomer = (customer) => {
    onSelect(customer);
    onClose();
  };

  const handleCreateCustomer = async () => {
      try {
        setError("");

        if (
          !newCustomer.name.trim() ||
          !newCustomer.phoneOrEmail.trim()
        ) {
          setError("Name and phone/email are required");
          return;
        }

        setCreating(true);

        const customer = await createCustomer({
            name:
              newCustomer.name.trim(),
            phoneOrEmail:
              newCustomer.phoneOrEmail.trim(),
        });

        onSelect(customer);

        onClose();

        setNewCustomer({
          name: "",
          phoneOrEmail: "",
        });
      } catch (error) {
        console.error(error);
        setError(
          error?.response?.data?.error ||
            "Unable to create customer"
        );
      } finally {
        setCreating(false);
      }
    };

  if (!isOpen) {
    return null;
  }

  const handleClose = () => {
    setSearch("");
    setShowCreateForm(false);
    setNewCustomer({
      name: "",
      phoneOrEmail: "",
    });

    setError("");
    onClose();
  };

  return (
    <div className="customer-modal-overlay">
      <div className="customer-modal">
        <div className="customer-modal-header">
          <h2>Select customer</h2>
          <button
            type="button"
            className="customer-modal-close"
            onClick={handleClose}
          >
            ×
          </button>
        </div>

        <div className="customer-modal-body">
          <Input
            label="Search customer"
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            placeholder="Name, phone or email"
          />

          {error && (
            <ErrorMessage>
              {error}
            </ErrorMessage>
          )}

          <div className="customer-results">
            {loading ? (
              <Loading />
            ) : customers.length ? (
              customers.map(
                (customer) => (
                  <Button
                    key={customer.id}
                    type="button"
                    className="customer-item"
                    onClick={() =>
                      handleSelectCustomer(customer)
                    }
                  >
                    <div className="customer-item-name">
                      {customer.name}
                    </div>

                    <div className="customer-item-contact">
                      {customer.phoneOrEmail}
                    </div>

                    <div className="customer-item-purchases">
                      Purchases:
                      {" "}
                      {customer.purchasesCount}
                    </div>
                  </Button>
                )
              )
            ) : (
              <div className="customer-empty">
                No customers found
              </div>
            )}
          </div>
        </div>

        <div className="customer-create-section">
          <Button
            variant="secondary"
            className="btn-block"
            onClick={() =>
              setShowCreateForm((prev) => !prev)
            }
          >
            {showCreateForm
              ? "Hide registration form"
              : "Register new customer"}
          </Button>

          {showCreateForm && (
            <div className="customer-create">
              <h3>
                Quick customer registration
              </h3>
              <Input
                label="Name"
                value={newCustomer.name}
                onChange={(event) =>
                  setNewCustomer(
                    (prev) => ({
                      ...prev,
                      name:
                        event.target.value,
                    })
                  )
                }
              />

              <Input
                label="Phone or Email"
                value={newCustomer.phoneOrEmail}
                onChange={(event) =>
                  setNewCustomer(
                    (prev) => ({
                      ...prev,
                      phoneOrEmail:
                        event.target.value,
                    })
                  )
                }
              />
              <Button
                variant="primary"
                className="btn-block"
                disabled={creating}
                onClick={handleCreateCustomer}
              >
                {creating
                  ? "Creating..."
                  : "Create and select"}
              </Button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}