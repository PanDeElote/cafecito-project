import Button from "../common/Button/Button";
import "./HistoryCard.css";

export default function SaleHistoryCard({
  sale,
  onView,
}) {
  if (!sale) {return null;}
  const {
    saleId,
    customer,
    paymentMethod,
    items = [],
    total = 0,
    createdAt,
  } = sale;

  const customerName = customer?.name || "Walk-in customer";

  const totalItems = items.reduce(
    (count, item) => count + item.quantity, 0
  );

  const paymentLabels = {
    cash: "Cash",
    card: "Card",
    transfer: "Transfer",
  };

  return (
    <article className="sale-history-card">
      {/* Header */}
      <header className="sale-history-card-header">
        <div>
          <h3 className="sale-history-card-id">
            {saleId}
          </h3>
          <span className="sale-history-card-date">
            {createdAt
              ? new Date(createdAt).toLocaleString()
              : "-"}
          </span>
        </div>

        <div className="sale-history-card-total">
          ${Number(total).toFixed(2)}
        </div>

      </header>

      {/* Body */}

      <section className="sale-history-card-body">
        <div className="sale-history-row">
          <span>Customer</span>

          <strong>{customerName}</strong>
        </div>
        <div className="sale-history-row">
          <span>Payment</span>

          <strong>
            {paymentLabels[paymentMethod] ??
              paymentMethod}
          </strong>
        </div>
        <div className="sale-history-row">
          <span>Products</span>

          <strong>
            {totalItems} item
            {totalItems !== 1 ? "s" : ""}
          </strong>
        </div>
      </section>

      {/* Footer */}
      <footer className="sale-history-card-footer">
        <Button
          variant="primary"
          onClick={() => onView?.(sale)}
        >
          View Receipt
        </Button>
      </footer>
    </article>
  );
}