import ProductCard from "../ProductCard/ProductCard";
import "./List.css";

export default function List({
  products = [],
  title = "Products",
}) {
  return (
    <section className="list">
      <header className="list-header">
        <h2 className="list-title">
          {title}
        </h2>

        <span className="list-count">
          {products.length} product
          {products.length !== 1 ? "s" : ""}
        </span>
      </header>

      {products.length === 0 ? (
        <div className="list-empty">
          <p className="list-empty-title">
            No products found
          </p>

          <p className="list-empty-text">
            Try another search or add products
            to your catalog.
          </p>
        </div>
      ) : (
        <div className="list-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}