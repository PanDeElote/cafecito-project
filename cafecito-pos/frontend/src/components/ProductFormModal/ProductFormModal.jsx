import { useEffect, useState } from "react";
import Button from "../common/Button/Button";
import Input from "../common/Input/Input";
import Loading from "../common/Loading/Loading";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import {
  createProduct,
  updateProduct,
} from "../../services/productService";
import "./ProductFormModal.css";

const INITIAL_FORM = {
  name: "",
  price: "",
  stock: "",
  image: "",
};

export default function ProductFormModal({
  isOpen,
  product = null,
  onClose,
  onSuccess,
}) {
  const [form, setForm] =
    useState(INITIAL_FORM);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const isEditing = Boolean(product);

  useEffect(() => {
    if (!isOpen) {
      setForm(INITIAL_FORM);
      setError("");
      return;
    }

    if (product) {
      setForm({
        name: product.name ?? "",
        price: product.price ?? "",
        stock: product.stock ?? "",
        image: product.image ?? "",
      });
    } else {
      setForm(INITIAL_FORM);
    }

    setError("");
  }, [isOpen, product]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (field) => (event) => {
    setForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const validate = () => {
    if (!form.name.trim()) {
      return "Product name is required.";
    }

    if (
      form.price === "" ||
      Number(form.price) < 0
    ) {
      return "Price must be greater than or equal to zero.";
    }

    if (
      form.stock === "" ||
      Number(form.stock) < 0
    ) {
      return "Stock must be greater than or equal to zero.";
    }

    if (!form.image.trim()) {
      return "Image URL is required.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        image: form.image.trim(),
      };

      if (isEditing) {
        await updateProduct(
          product.id,
          payload
        );
      } else {
        await createProduct(payload);
      }

      onSuccess?.();
    } catch (err) {
      setError(
        err.response?.data?.error ??
          "Unable to save product."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-form-overlay">
      <div className="product-form-modal">

        <header className="product-form-header">
          <h2>
            {isEditing
              ? "Edit Product"
              : "New Product"}
          </h2>

          <button
            className="product-form-close"
            onClick={onClose}
            disabled={loading}
          >
            ✕
          </button>
        </header>

        <form
          className="product-form"
          onSubmit={handleSubmit}
        >
          <Input
            label="Name"
            value={form.name}
            onChange={handleChange("name")}
            disabled={loading}
          />

          <Input
            type="number"
            label="Price"
            value={form.price}
            onChange={handleChange("price")}
            disabled={loading}
            min="0"
            step="0.01"
          />

          <Input
            type="number"
            label="Stock"
            value={form.stock}
            onChange={handleChange("stock")}
            disabled={loading}
            min="0"
          />

          <Input
            label="Image URL"
            value={form.image}
            onChange={handleChange("image")}
            disabled={loading}
          />

          {error && (
            <ErrorMessage>
              {error}
            </ErrorMessage>
          )}

          <footer className="product-form-actions">
            <Button
              variant="secondary"
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              variant="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <Loading />
              ) : isEditing ? (
                "Save Changes"
              ) : (
                "Create Product"
              )}
            </Button>
          </footer>
        </form>
      </div>
    </div>
  );
}