import Button from "../common/Button";
import "./ReceiptModal.css";

export default function ReceiptModal({
  isOpen,
  sale,
  onNewSale,
  onPrint,
  onClose,
}) {
  if (!isOpen || !sale) {
    return null;
  }

  const {
    saleId,
    customer,
    paymentMethod,
    items = [],
    subtotal,
    discountAmount,
    discountPercent,
    total,
    createdAt,
  } = sale;

  return (
    <div className="sale-success-overlay">
      <div className="sale-success-modal">

        {/* HEADER */}

        <header className="sale-success-header">
          <div>
            <h2>Sale Completed</h2>

            <p>
              The sale has been registered successfully.
            </p>
          </div>

          <button
            className="sale-success-close"
            onClick={onClose}
          >
            ✕
          </button>
        </header>

        {/* TICKET */}

        <section className="sale-ticket">

          <div className="sale-ticket-header">
            <h3>Cafecito Feliz</h3>

            <span>Receipt</span>
          </div>

          <div className="sale-ticket-info">

            <div className="sale-ticket-row">
              <span>Sale</span>

              <span>{saleId}</span>
            </div>

            <div className="sale-ticket-row">
              <span>Date</span>

              <span>
                {createdAt
                  ? new Date(
                      createdAt
                    ).toLocaleString()
                  : "-"}
              </span>
            </div>

            <div className="sale-ticket-row">
              <span>Customer</span>

              <span>
                {customer?.name ??
                  "Walk-in customer"}
              </span>
            </div>

            <div className="sale-ticket-row">
              <span>Payment</span>

              <span>
                {paymentMethod}
              </span>
            </div>

          </div>

          <div className="sale-ticket-divider" />

          <div className="sale-ticket-items">

            {items.map((item) => (
              <div
                key={item.productId}
                className="sale-ticket-item"
              >
                <div>
                  <div className="sale-ticket-product">
                    {item.productName}
                  </div>

                  <div className="sale-ticket-qty">
                    {item.quantity} × $
                    {Number(item.unitPrice).toFixed(2)}
                  </div>
                </div>

                <strong>
                  $
                  {Number(item.lineTotal).toFixed(2)}
                </strong>
              </div>
            ))}

          </div>

          <div className="sale-ticket-divider" />

          <div className="sale-ticket-summary">

            <div className="sale-ticket-row">
              <span>Subtotal</span>

              <span>
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="sale-ticket-row">
              <span>
                Discount ({discountPercent}%)
              </span>

              <span>
                -$
                {discountAmount.toFixed(2)}
              </span>
            </div>

            <div className="sale-ticket-row sale-ticket-total">
              <span>Total</span>

              <span>
                ${total.toFixed(2)}
              </span>
            </div>

          </div>

        </section>

        {/* ACTIONS */}

        <footer className="sale-success-actions">

          <Button
            variant="secondary"
            onClick={onPrint}
          >
            Print Receipt
          </Button>

          <Button
            variant="primary"
            onClick={onClose}
          >
            New Sale
          </Button>

        </footer>

      </div>
    </div>
  );
}