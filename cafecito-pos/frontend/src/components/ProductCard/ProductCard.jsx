import Button from "../common/Button/Button";
import useProductAction from "../../hooks/useProductAction";
import useAdminProductActions from "../../hooks/useAdminProductAction";


import "./ProductCard.css";

export default function ProductCard({ 
  product, 
  admin = false,
  onEdit,
  onDeleted,
 }) {
  const {
    label,
    disabled,
    action,
    quantityInCart,
  } = useProductAction(product);
  const {
//    loading,
    editAction,
    deleteAction
  } = useAdminProductActions({
    product,
    onEdit,
    onDeleted,
  });

  if (!product) {
    return null;
  }

  const {
    name,
    price,
    stock,
    image,
  } = product;

  return (
    <article className="product-card">
      <div className="product-card-image-container">
        <img
          src={image}
          alt={name}
          className="product-card-image"
          loading="lazy"
        />
      </div>

      <div className="product-card-content">
        <div className="product-card-header">
          <h3 className="product-card-title">
            {name}
          </h3>

          <p className="product-card-price">
            ${price.toFixed(2)}
          </p>
        </div>

        <div className="product-card-meta">
          <span className="product-card-stock">
            Stock: {stock}
          </span>

          {quantityInCart > 0 && (
            <span className="product-card-cart-quantity">
              In cart: {quantityInCart}
            </span>
          )}
        </div>

        <div className="product-card-actions">
          {admin ? (
            <>
              <Button
                type="button"
                disabled={editAction.disabled}
                onClick={editAction.onClick}
              >
                {editAction.label}
              </Button>
          
              <Button
                type="button"
                variant="danger"
                disabled={deleteAction.disabled}
                onClick={deleteAction.onClick}
              >
                {deleteAction.label}
              </Button>
            </>
          ) : (
            <Button
              type="button"
              variant="primary"
              className="product-card-button"
              disabled={disabled}
              onClick={action}
            >
              {label}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}