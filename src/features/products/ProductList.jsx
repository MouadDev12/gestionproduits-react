import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  deleteProduct,
  selectFilteredProducts,
  selectProductsLoading,
  selectProductsError,
  selectProductsFilters,
  selectProductsPagination,
  setFilters,
  setPagination,
  clearError
} from './ProductSlice';
import ProductForm from './ProductForm';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import Pagination from './Pagination';
import { Search, Plus, AlertCircle, Loader2 } from 'lucide-react';

const ProductList = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const filters = useSelector(selectProductsFilters);
  const pagination = useSelector(selectProductsPagination);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSearch = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      dispatch(deleteProduct(productId));
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleClearError = () => {
    dispatch(clearError());
  };

  // Pagination des produits filtrés
  const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
  const endIndex = startIndex + pagination.itemsPerPage;
  const paginatedProducts = products.slice(startIndex, endIndex);

  return (
    <div className="product-management">
      <div className="header">
        <h1>Gestion des Produits</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={20} />
          Ajouter un produit
        </button>
      </div>

      {error && (
        <div className="error-banner">
          <AlertCircle size={20} />
          <span>{error}</span>
          <button onClick={handleClearError} className="btn-close">×</button>
        </div>
      )}

      <div className="search-section">
        <div className="search-input">
          <Search size={20} />
          <input
            type="text"
            placeholder="Rechercher par nom, description ou SKU..."
            value={filters.search}
            onChange={handleSearch}
          />
        </div>
      </div>

      <ProductFilters />

      <div className="products-stats">
        <p>
          {products.length} produit{products.length !== 1 ? 's' : ''} trouvé{products.length !== 1 ? 's' : ''}
          {filters.search || filters.category || filters.status ?
            ` (${pagination.totalItems} au total)` : ''
          }
        </p>
      </div>

      {loading ? (
        <div className="loading">
          <Loader2 size={32} className="spinner" />
          <p>Chargement des produits...</p>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {paginatedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {products.length === 0 && !loading && (
            <div className="empty-state">
              <p>Aucun produit trouvé</p>
              {(filters.search || filters.category || filters.status) && (
                <button
                  className="btn btn-secondary"
                  onClick={() => dispatch(setFilters({ search: '', category: '', status: '' }))}
                >
                  Effacer les filtres
                </button>
              )}
            </div>
          )}

          {products.length > pagination.itemsPerPage && (
            <Pagination
              currentPage={pagination.currentPage}
              totalItems={products.length}
              itemsPerPage={pagination.itemsPerPage}
              onPageChange={(page) => dispatch(setPagination({ currentPage: page }))}
            />
          )}
        </>
      )}

      {showForm && (
        <ProductForm
          key={editingProduct ? editingProduct.id : 'new'}
          product={editingProduct}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default ProductList;