import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import Button from "../common/Button";
import Loading from "../common/Loading/Loading";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import "./CheckoutModal.css";

export default function CheckoutModal({
  isOpen,
  onClose,
  onSuccess,
}) {
  const {
    items,
    customer,
    paymentMethod,
    setPaymentMethod,
    subtotal,
    estimatedDiscountPercent,
    estimatedDiscountAmount,
    estimatedTotal,
    checkout,
    processing,
  } = useCart();

  const [error, setError] = useState("");
  const [step, setStep] = useState("confirm"); 
  const [saleResult, setSaleResult] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setError("");
      setStep("confirm");
      setSaleResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirmSale = async () => {
    setError("");
    const result = await checkout();

    if (!result.success) {
      setError(result.error || "Unable to process sale");
      return;
    }

    setSaleResult(result.sale);
    setStep("success");

    if (onSuccess) {
      onSuccess(result.sale);
    }
  };

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal">

        {/* HEADER */}
        <div className="checkout-header">
          <h2>
            {step === "confirm" ? "Confirm Sale" : "Sale Completed"}
          </h2>

          <button
            className="checkout-close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div className="checkout-content">

          {/* CUSTOMER */}
          <section className="checkout-section">
            <h3>Customer</h3>

            <div className="checkout-box">
              {customer ? (
                <>
                  <div className="checkout-customer-name">
                    {customer.name}
                  </div>
                  <div className="checkout-customer-contact">
                    {customer.phoneOrEmail}
                  </div>
                </>
              ) : (
                <span className="checkout-empty">
                  Walk-in customer
                </span>
              )}
            </div>
          </section>

          {/* ITEMS */}
          <section className="checkout-section">
            <h3>Products</h3>

            <div className="checkout-items">
              {items.map((item) => (
                <div key={item.id} className="checkout-item">
                  <span>
                    {item.quantity}x {item.name}
                  </span>

                  <span>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* PAYMENT METHOD */}
          {step === "confirm" && (
            <section className="checkout-section">
              <h3>Payment Method</h3>

              <div className="checkout-payment">
                {["cash", "card", "transfer"].map((method) => (
                  <label key={method} className="checkout-radio">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                    />

                    <span>
                      {method === "cash" && "Cash"}
                      {method === "card" && "Card"}
                      {method === "transfer" && "Transfer"}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          )}

          {/* SUMMARY */}
          <section className="checkout-summary">
            <div className="checkout-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="checkout-row">
              <span>
                Discount ({estimatedDiscountPercent}%)
              </span>
              <span>
                -${estimatedDiscountAmount.toFixed(2)}
              </span>
            </div>

            <div className="checkout-row checkout-total">
              <span>Total</span>
              <span>${estimatedTotal.toFixed(2)}</span>
            </div>
          </section>

          {/* ERROR */}
          {error && (
            <ErrorMessage>{error}</ErrorMessage>
          )}

          {/* SUCCESS */}
          {step === "success" && saleResult && (
            <div className="checkout-success">
              <h3>Sale Completed</h3>

              <p>
                Ticket: <strong>{saleResult.saleId}</strong>
              </p>

              <p>Total: ${saleResult.total}</p>
            </div>
          )}
        </div>

        {/* ACTIONS */}
        <div className="checkout-actions">

          {step === "confirm" ? (
            <>
              <Button
                variant="secondary"
                onClick={onClose}
                disabled={processing}
              >
                Cancel
              </Button>

              <Button
                variant="success"
                onClick={handleConfirmSale}
                disabled={processing || !items.length}
              >
                {processing ? (
                  <Loading />
                ) : (
                  "Confirm Sale"
                )}
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              onClick={onClose}
            >
              Close
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}