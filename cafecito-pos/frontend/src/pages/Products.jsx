import { useEffect, useState, useCallback } from "react";
import Button from "../components/common/Button/Button";
import Loading from "../components/common/Loading/Loading";
import ErrorMessage from "../components/common/ErrorMessage/ErrorMessage";
import AdminProductList from "../components/AdminProductsList/AdminProductList";
import ProductFormModal from "../components/ProductFormModal/ProductFormModal";
import { getProducts } from "../services/productService";
//import "./Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] =
    useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] =
    useState({
      total: 0,
      page: 1,
      limit: 10,
    });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

    const loadProducts = useCallback(async () => {
      try {
        setLoading(true);
        setError("");
    
        const response = await getProducts({
          q: debouncedQuery,
          page,
          limit: pagination.limit,
        });
    
        setProducts(response.data);
    
        setPagination({
          total: response.total,
          page: response.page,
          limit: response.limit,
        });
      } catch (err) {
        setProducts([]);
    
        setError(
          "Could not load products. Try again later."
        );
      } finally {
        setLoading(false);
      }
    }, [debouncedQuery, page, pagination.limit]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleCreate = () => {
    setSelectedProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProduct(null);
  };

  const handleSuccess = async () => {
    handleCloseModal();
    await loadProducts();
  };

  const totalPages = Math.max(
    1,
    Math.ceil(
      pagination.total / pagination.limit
    )
  );

  return (
    <main className="products-page">
      <div className="products-page-header">
        <Button
          variant="primary"
          onClick={handleCreate}
        >
          New Product
        </Button>
      </div>

      {loading ? (
        <Loading>
          Loading products...
        </Loading>
      ) : error ? (
        <ErrorMessage>
          {error}
        </ErrorMessage>
      ) : (
        <AdminProductList
          title="Products"
          products={products}
          query={query}
          onSearch={setQuery}
          page={page}
          totalPages={totalPages}
          totalProducts={pagination.total}
          onPrevious={() =>
            setPage((prev) => prev - 1)
          }
          onNext={() =>
            setPage((prev) => prev + 1)
          }
          onEdit={handleEdit}
          onDelete={loadProducts}
        />
      )}

      <ProductFormModal
        isOpen={modalOpen}
        product={selectedProduct}
        onClose={handleCloseModal}
        onSuccess={handleSuccess}
      />
    </main>
  );
}