import { useState } from "react";
import { deleteProduct } from "../services/productService";
import { useToast } from "../context/ToastContext";

export default function useAdminProductActions({
  product,
  onEdit,
  onDeleted,
}) {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    if (!product) {
      return;
    }

    onEdit?.(product);
  };

  const handleDelete = async () => {
    if (!product || loading) {
      return;
    }

    const confirmed = window.confirm(
      `Delete "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setLoading(true);

      await deleteProduct(product.id);

      showToast({
        type: "success",
        title: "Product deleted",
        message: `${product.name} was removed successfully.`,
      });

      onDeleted?.(product.id);
    } catch (error) {
      console.error(error);

      showToast({
        type: "error",
        title: "Delete failed",
        message:
          error.response?.data?.error ??
          "Could not delete the product.",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,

    editAction: {
      label: "Edit",
      disabled: loading,
      onClick: handleEdit,
    },

    deleteAction: {
      label: loading ? "Deleting..." : "Delete",
      disabled: loading,
      onClick: handleDelete,
    },
  };
}