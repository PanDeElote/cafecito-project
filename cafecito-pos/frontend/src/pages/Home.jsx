import { useEffect, useState } from "react";
import List from "../components/List/List";
import Search from "../components/common/Search/Search";
import ErrorMessage from "../components/common/ErrorMessage/ErrorMessage";
import Loading from "../components/common/Loading/Loading";
import { getProducts } from "../services/productService";
import CartSidebar from "../components/cart/CartSidebar";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Reiniciar paginación al buscar
  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getProducts({
          page,
          limit: 10,
          q: search,
        });

        setProducts(response.data);

        setPagination({
          total: response.total,
          page: response.page,
          limit: response.limit,
        });
      } catch (err) {
        setProducts([]);
        setError("Could not get products. Try later.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [page, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(pagination.total / pagination.limit)
  );

  return (
    <div className="home">
      <div className="home-body">
        <div className="home-content">
          <main className="home-main">
            <Search
              value={search}
              onChange={setSearch}
              placeholder="Search products..."
              label="Search products"
              className="home-search"
            />

            {loading ? (
              <Loading>
                Loading products...
              </Loading>
            ) : error ? (
              <ErrorMessage>
                {error}
              </ErrorMessage>
            ) : products.length ? (
              <>
                <List
                  title="Cafe Menu"
                  products={products}
                />

                <div className="home-pagination">
                  <button
                    className="home-pagination_button"
                    disabled={page === 1}
                    onClick={() =>
                      setPage((prev) => prev - 1)
                    }
                  >
                    Previous
                  </button>

                  <span className="home-pagination_text">
                    Page {page} of {totalPages}
                  </span>

                  <button
                    className="home-pagination_button"
                    disabled={page === totalPages}
                    onClick={() =>
                      setPage((prev) => prev + 1)
                    }
                  >
                    Next
                  </button>

                </div>
              </>
            ) : (
              <ErrorMessage>
                No products found
              </ErrorMessage>
            )}
          </main>
          <CartSidebar />
        </div>
      </div>
    </div>
  );
}