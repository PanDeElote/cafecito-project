import { useEffect, useState } from "react";
import CustomerCard from "../CustomerCard/CustomerCard";
import Search from "../common/Search/Search";
import Pagination from "../common/Pagination/Pagination";
import Loading from "../common/Loading/Loading";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import { getCustomers } from "../../services/customerService";
import "./CustomerList.css";

export default function CustomerList({
  title = "Customers",
  limit = 20,
}) {
  const [customers, setCustomers] = useState([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] =
    useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit,
  });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getCustomers({
            q: debouncedQuery,
            page,
            limit,
          });

        setCustomers(response.data);

        setPagination({
          total: response.total,
          page: response.page,
          limit: response.limit,
        });
      } catch (err) {
        setCustomers([]);
        setError(
          "Could not load customers. Try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    loadCustomers();
  }, [debouncedQuery, page, limit]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      pagination.total / pagination.limit
    )
  );

  return (
    <section className="customer-list">
      <header className="customer-list-header">
        <div>
          <h2 className="customer-list-title">
            {title}
          </h2>

          <span className="customer-list-count">
            {pagination.total} customer
            {pagination.total !== 1 ? "s" : ""}
          </span>
        </div>

        <Search
          value={query}
          onChange={setQuery}
          placeholder="Search customers..."
        />
      </header>

      {loading ? (
        <Loading>
          Loading customers...
        </Loading>
      ) : error ? (
        <ErrorMessage>
          {error}
        </ErrorMessage>
      ) : customers.length === 0 ? (
        <div className="customer-list-empty">
          <p className="customer-list-empty-title">
            No customers found
          </p>

          <p className="customer-list-empty-text">
            Try another search.
          </p>
        </div>
      ) : (
        <>
          <div className="customer-list-grid">
            {customers.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
              />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPrevious={() =>
              setPage((prev) => prev - 1)
            }
            onNext={() =>
              setPage((prev) => prev + 1)
            }
          />
        </>
      )}
    </section>
  );
}