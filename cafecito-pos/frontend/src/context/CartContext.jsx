import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import { createSale } from "../services/saleService";

const CartContext = createContext(null);
const STORAGE_KEY = "cafecito-cart";

function calculateEstimatedDiscount(purchasesCount = 0) {
  if (purchasesCount >= 8) { return 15;}
  if (purchasesCount >= 4) { return 10;}
  if (purchasesCount >= 1) { return 5;}

  return 0;
}

export function CartProvider({ children }) {
  const { isAuth } = useAuth();

  const [items, setItems] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [processing, setProcessing] = useState(false);
  
  // LOAD STORAGE
  useEffect(() => {
    if (!isAuth) {
      return;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) { return;}

      const parsed = JSON.parse(saved);

      setItems(parsed.items || []);
      setCustomer(parsed.customer || null);

      setPaymentMethod(parsed.paymentMethod || "cash");
    } catch (error) {
      console.error(
        "Error loading cart:",
        error
      );
    }
  }, [isAuth]);

  // SAVE STORAGE
  useEffect(() => {
    if (!isAuth) {
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items,
          customer,
          paymentMethod,
        })
      );
    } catch (error) {
      console.error(
        "Error saving cart:",
        error
      );
    }
  }, [
    items,
    customer,
    paymentMethod,
    isAuth,
  ]);
  
  // PRODUCTS
  const addProduct = (product) => {
    setItems((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                ),
              }
            : item
        );
      }

      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          stock: product.stock,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  const removeProduct = (productId) => {
    setItems((current) =>
      current.filter(
        (item) => item.id !== productId
      )
    );
  };

  const updateQuantity = (
    productId,
    quantity
  ) => {
    if (quantity <= 0) {
      removeProduct(productId);
      return;
    }

    setItems((current) =>
      current.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.min(
            quantity,
            item.stock
          ),
        };
      })
    );
  };

  const increaseQuantity = (productId) => {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.min(
            item.quantity + 1,
            item.stock
          ),
        };
      })
    );
  };

  const decreaseQuantity = (productId) => {
    setItems((current) =>
      current
        .map((item) => {
          if (item.id !== productId) {
            return item;
          }

          return {
            ...item,
            quantity: item.quantity - 1,
          };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // CUSTOMER
  const selectCustomer = (customerData) => {
    setCustomer(customerData);
  };

  const clearCustomer = () => {
    setCustomer(null);
  };
  
  // TOTALS
  const subtotal = useMemo(() => {
    return Number(
      items
        .reduce(
          (total, item) =>
            total +
            item.price * item.quantity,
          0
        )
        .toFixed(2)
    );
  }, [items]);

  const estimatedDiscountPercent =
    useMemo(() => {
      return calculateEstimatedDiscount(
        customer?.purchasesCount || 0
      );
    }, [customer]);

  const estimatedDiscountAmount =
    useMemo(() => {
      return Number(
        (
          subtotal *
          (estimatedDiscountPercent / 100)
        ).toFixed(2)
      );
    }, [
      subtotal,
      estimatedDiscountPercent,
    ]);

  const estimatedTotal = useMemo(() => {
    return Number(
      (
        subtotal -
        estimatedDiscountAmount
      ).toFixed(2)
    );
  }, [
    subtotal,
    estimatedDiscountAmount,
  ]);

  // CLEAR
  const clearCart = () => {
    setItems([]);
    setCustomer(null);
    setPaymentMethod("cash");

    localStorage.removeItem(
      STORAGE_KEY
    );
  };
  
  // CHECKOUT
  const checkout = async () => {
    try{
      setProcessing(true);
      if (!items.length) {
        return {
          success: false,
          error: "Cart is empty",
        };
      }

      const payload = {
        customerId:
          customer?.id || undefined,
        paymentMethod,
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const sale = await createSale(payload);

      clearCart();

      return{
        success: true,
        sale,
      };
    }catch (error) {
      return {
        success: false,
        error:
          error?.response?.data?.message ||
          "Unable to process sale",
      };
    }finally{
      setProcessing(false);
    }
  };

  // VALUE
  const value = {
    items,
    customer,
    paymentMethod,

    subtotal,

    estimatedDiscountPercent,
    estimatedDiscountAmount,
    estimatedTotal,

    addProduct,
    removeProduct,

    updateQuantity,
    increaseQuantity,
    decreaseQuantity,

    selectCustomer,
    clearCustomer,

    setPaymentMethod,

    clearCart,
    checkout,
    processing,

    itemCount: items.reduce(
      (total, item) =>
        total + item.quantity,
      0
    ),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}