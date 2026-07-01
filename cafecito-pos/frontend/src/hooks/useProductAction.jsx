import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function useProductAction(product) {
  const navigate = useNavigate();

  const { isAuth } = useAuth();
  const { items,  addProduct } = useCart();
  const { showToast } = useToast();
  const productId = product?.id;
  const existingItem = useMemo(() => {
    if (!productId) {return null;}

    return items.find((item) => item.id === productId);
  }, [items, productId]);

  const quantityInCart = existingItem?.quantity ?? 0;

  const stock = product?.stock ?? 0;

  const requireAuth = () => {
    if (isAuth) {
      return true;
    }

    showToast({
      title: "Authentication required",
      message: "Please log in to add products",
      type: "warning",
    });

    navigate("/login");

    return false;
  };

  if (!product || !productId) {
    return {
      label: "",
      disabled: true,
      hidden: true,
      action: () => {},
    };
  }

  const addItem = () => {
    if (!requireAuth()) {
      return;
    }

    addProduct(product);

    showToast({
      title: "Product added",
      message: `${product.name} added to cart`,
      type: "success",
    });
  };

  let label = "Add to cart";
  let disabled = false;
  let action = addItem;

  if (stock <= 0) {
    label = "Out of stock";

    disabled = true;

    action = () => {
      showToast({
        title: "Out of stock",
        message: "This product is unavailable",
        type: "error",
      });
    };
  } else if (quantityInCart >= stock) {
    label = "Maximum reached";

    disabled = true;

    action = () => {
      showToast({
        title: "Stock limit reached",
        message: `Only ${stock} units available`,
        type: "warning",
      });
    };
  }

  return {
    label,
    disabled,
    hidden: false,
    quantityInCart,
    action,
  };
}