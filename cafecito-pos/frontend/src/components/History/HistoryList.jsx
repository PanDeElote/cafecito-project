import { useEffect, useState, useCallback } from "react";
import Search from "../common/Search/Search";
import Pagination from "../common/Pagination/Pagination";
import SaleHistoryCard from "./HistoryCard";
import ReceiptModal from "../ReceiptModal/ReceiptModal";
import Loading from "../common/Loading/Loading";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import { getSales, getSaleById } from "../../services/saleService";
import "./HistoryList.css";

const PAGE_SIZE = 10;

export default function HistoryList({
  title = "Sales History",
}) {
  const [sales, setSales] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSale, setSelectedSale] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadSales = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
  
      const response = await getSales({
        q: search,
        page,
        limit: PAGE_SIZE,
      });
  
      setSales(response.data);
  
      setPagination({
        total: response.total,
        page: response.page,
        limit: response.limit,
      });
    } catch (err) {
      console.error(err);
      setSales([]);
      setError("Unable to load sales history.");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadSales();
    }, 300);

    return () => clearTimeout(timeout);
  }, [loadSales]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleViewSale = async (sale) => {
    try {
      setLoading(true);
      const completeSale = await getSaleById(sale.id);

      setSelectedSale(completeSale);
      setModalOpen(true);
    } catch (err) {
      console.error(err);
      setError("Unable to load receipt.");
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(
    1, Math.ceil(pagination.total / pagination.limit)
  );

  return (
    <section className="history-list">
      <header className="history-list-header">
        <h2>{title}</h2>
        <Search
          value={search}
          onChange={handleSearch}
          placeholder="Search by sale ID..."
        />
      </header>
      {loading && (
        <Loading>
          Loading sales...
        </Loading>
      )}

      {!loading && error && (
        <ErrorMessage>
          {error}
        </ErrorMessage>
      )}

      {!loading &&
        !error &&
        sales.length === 0 && (
          <ErrorMessage>
            No sales found.
          </ErrorMessage>
        )}

      {!loading &&
        !error &&
        sales.length > 0 && (
          <>
            <div className="history-list-content">
              {sales.map((sale) => (
                <SaleHistoryCard
                  key={sale.id}
                  sale={sale}
                  onView={() => handleViewSale(sale)}
                />
              ))}
            </div>

            <Pagination
              page={pagination.page}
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

      <ReceiptModal
        isOpen={modalOpen}
        sale={selectedSale}
        onClose={() => {
          setModalOpen(false);
          setSelectedSale(null);
        }}
      />
    </section>
  );
}