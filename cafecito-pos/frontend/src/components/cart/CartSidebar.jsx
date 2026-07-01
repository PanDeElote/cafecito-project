import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import CustomerSelectorModal from "./CustomerSelectorModel";
import CheckoutModal from "../checkout/CheckoutModal";
import ReceiptModal from "../ReceiptModal/ReceiptModal";
import Button from "../common/Button";
import Loading from "../common/Loading/Loading";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import "./CartSidebar.css";

export default function CartSidebar({
  onSelectCustomer,
}) {
  const {
    items,
    customer,
    selectCustomer,
    subtotal,
    estimatedDiscountPercent,
    estimatedDiscountAmount,
    estimatedTotal,
    itemCount,
    processing,
    updateQuantity,
    removeProduct,
    clearCart,
  } = useCart();

  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [completedSale, setCompletedSale] = useState(null);
  const { isAuth } = useAuth();
  const { showToast } = useToast();

  const handleCheckoutSuccess = (sale) => {
  setCheckoutOpen(false);
  setCompletedSale(sale);
  setSuccessOpen(true);

  showToast({
    title: "Sale completed",
    message: "The sale was registered successfully",
    type: "success",
  });
  };

  if (!isAuth) {
    return (
      <aside className="cart-sidebar">
        <div className="cart-sidebar-header">
          <h2 className="cart-sidebar-title">
            Current Sale
          </h2>
        </div>

        <ErrorMessage>
          You must be logged in to use the cart.
        </ErrorMessage>
        <Link to="/login">Log In</Link>
      </aside>
    );
  }

  return (
    <aside className="cart-sidebar">

      {/* HEADER */}
      <div className="cart-sidebar-header">
        <h2 className="cart-sidebar-title">
          Current Sale
        </h2>

        <span className="cart-sidebar-count">
          {itemCount} item
          {itemCount !== 1 ? "s" : ""}
        </span>
      </div>

      {/* CUSTOMER */}
      <section className="cart-section">
        <div className="cart-section-header">
          <h3 className="cart-section-title">
            Customer
          </h3>
        </div>

        <div className="cart-customer">
          {customer ? (
            <>
              <div className="cart-customer-name">
                {customer.name}
              </div>

              <div className="cart-customer-contact">
                {customer.phoneOrEmail}
              </div>
            </>
          ) : (
            <div className="cart-empty-customer">
              No customer selected
            </div>
          )}
        </div>

        <Button
          variant="secondary"
          className="btn-block"
          onClick={() => setCustomerModalOpen(true)}
        >
          {customer
            ? "Change customer"
            : "Select customer"}
        </Button>
      </section>

      {/* ITEMS */}
      <section className="cart-section cart-items-section">
        <div className="cart-section-header">
          <h3 className="cart-section-title">
            Products
          </h3>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            No products added
          </div>
        ) : (
          <div className="cart-items">
            {items.map((item) => (
              <div
                key={item.id}
                className="cart-item"
              >
                <div className="cart-item-top">
                  <div className="cart-item-name">
                    {item.name}
                  </div>

                  <div className="cart-item-price">
                    $
                    {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>

                <div className="cart-item-bottom">
                  <div className="cart-item-controls">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                    >
                      -
                    </Button>

                    <span className="cart-item-quantity">
                      {item.quantity}
                    </span>

                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </Button>
                  </div>

                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() =>
                      removeProduct(item.id)
                    }
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      
      {/* SUMMARY */}
      <section className="cart-section">
        <div className="cart-summary">
          <div className="cart-summary-row">
            <span>Subtotal</span>

            <span>
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div className="cart-summary-row">
            <span>
              Estimated discount
              {estimatedDiscountPercent > 0 &&
                ` (${estimatedDiscountPercent}%)`}
            </span>

            <span>
              -$
              {estimatedDiscountAmount.toFixed(
                2
              )}
            </span>
          </div>

          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>

            <span>${estimatedTotal.toFixed(2)}</span>
          </div>
        </div>
      </section>

      
      {/* ACTIONS */}
      <section className="cart-actions">
        <Button
          variant="secondary"
          className="btn-block"
          disabled={!items.length}
          onClick={clearCart}
        >
          Clear cart
        </Button>

        <Button
          variant="success"
          className="btn-block"
          disabled={processing || !items.length}
          onClick={() => setCheckoutOpen(true)}
        >
          {processing ? (
            <Loading />
          ) : (
            "Charge"
          )}
        </Button>
      </section>
      <CustomerSelectorModal
        isOpen={customerModalOpen}
        onClose={() =>
          setCustomerModalOpen(false)
        }
        onSelect={selectCustomer}
      />
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={handleCheckoutSuccess}
      />
      <ReceiptModal
        isOpen={successOpen}
        sale={completedSale}
        onClose={() => {
          setSuccessOpen(false);
          setCompletedSale(null);
        }}
      />
    </aside>
  );
}

  /*const handleCheckout = async () => {
    if (!items.length) {
      showToast({
        title: "Empty cart",
        message:
          "Add at least one product before charging",
        type: "warning",
      });

      return;
    }

    const result = await checkout();

    if (result?.success) {
      showToast({
        title: "Sale completed",
        message: "The sale was registered successfully",
        type: "success",
      });

      return;
    }

    showToast({
      title: "Sale failed",
      message: result?.error || "Unable to complete the sale",
      type: "error",
    });
  };*/