import ProductCard from "../ProductCard/ProductCard";
import Search from "../common/Search/Search";
import Pagination from "../common/Pagination/Pagination";
import "./AdminProductList.css";

export default function AdminProductList({
  title = "Products",
  products = [],
  query = "",
  onSearch,
  page = 1,
  totalPages = 1,
  totalProducts = 0,
  onPrevious,
  onNext,
  onEdit,
  onDelete,
}) {
  return (
    <section className="admin-product-list">
      {/* HEADER */}
      <header className="admin-product-list-header">
        <div>
          <h2 className="admin-product-list-title">
            {title}
          </h2>

          <span className="admin-product-list-count">
            {totalProducts} product
            {totalProducts !== 1 ? "s" : ""}
          </span>
        </div>

        <Search
          value={query}
          onChange={onSearch}
          placeholder="Search products..."
        />
      </header>

      {/* GRID */}
      {products.length === 0 ? (
        <div className="admin-product-list-empty">
          <p className="admin-product-list-empty-title">
            No products found
          </p>

          <p className="admin-product-list-empty-text">
            Try another search.
          </p>
        </div>
      ) : (
        <>
          <div className="admin-product-list-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                admin
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPrevious={onPrevious}
            onNext={onNext}
          />
        </>
      )}
    </section>
  );
}