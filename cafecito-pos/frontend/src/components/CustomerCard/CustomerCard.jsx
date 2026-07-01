import "./CustomerCard.css";

export default function CustomerCard({
  customer,
  actions,
}) {
  if (!customer) {
    return null;
  }

  const {
    name,
    phoneOrEmail,
    purchasesCount,
  } = customer;

  return (
    <article className="customer-card">
      <header className="customer-card__header">
        <h3 className="customer-card__name">
          {name}
        </h3>
      </header>

      <div className="customer-card__body">
        <div className="customer-card__field">
          <span className="customer-card__label">
            Contact
          </span>

          <span className="customer-card__value">
            {phoneOrEmail}
          </span>
        </div>

        <div className="customer-card__field">
          <span className="customer-card__label">
            Purchases
          </span>

          <span className="customer-card__value">
            {purchasesCount}
          </span>
        </div>
      </div>

      {actions && (
        <footer className="customer-card__footer">
          {actions}
        </footer>
      )}
    </article>
  );
}