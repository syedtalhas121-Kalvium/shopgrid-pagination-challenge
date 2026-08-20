import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 20;

export default function Products() {
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/products?page=${page}&limit=${PAGE_SIZE}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        setProducts(json.data);
        setPagination(json.pagination);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, [page]);

  if (loading && !pagination) {
    return (
      <div className="state-loading">
        <div className="spinner" />
        <span>Loading products…</span>
      </div>
    );
  }

  if (error && !pagination) {
    return (
      <div className="state-error">
        <span className="error-title">Failed to load products</span>
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1 className="products-title">All Products</h1>
        {pagination && (
          <span className="products-count">
            {pagination.total.toLocaleString()} products found
          </span>
        )}
      </div>

      {error && (
        <div className="inline-error" role="alert">
          Unable to load page {page}: {error}
        </div>
      )}

      <div className={`product-grid${loading ? ' is-loading' : ''}`} aria-busy={loading}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {loading && pagination && (
        <div className="page-loading" role="status">
          Loading page {page}…
        </div>
      )}

      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}
