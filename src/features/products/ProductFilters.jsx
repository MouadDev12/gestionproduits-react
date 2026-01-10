import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, selectProductsFilters, selectProducts } from './ProductSlice';
import { Filter, RotateCcw } from 'lucide-react';

const ProductFilters = () => {
  const dispatch = useDispatch();
  const filters = useSelector(selectProductsFilters);
  const allProducts = useSelector(selectProducts);

  // Extraire les catégories uniques des produits
  const categories = [...new Set(allProducts.map(product => product.category))].sort();

  const handleFilterChange = (filterType, value) => {
    dispatch(setFilters({ [filterType]: value }));
  };

  const handleClearFilters = () => {
    dispatch(setFilters({
      search: '',
      category: '',
      status: '',
      sortBy: 'name',
      sortOrder: 'asc'
    }));
  };

  const hasActiveFilters = filters.search || filters.category || filters.status || 
                          filters.sortBy !== 'name' || filters.sortOrder !== 'asc';

  return (
    <div className="product-filters">
      <div className="filters-header">
        <div className="filters-title">
          <Filter size={18} />
          <span>Filtres et tri</span>
        </div>
        {hasActiveFilters && (
          <button 
            className="btn btn-secondary btn-sm"
            onClick={handleClearFilters}
            title="Effacer tous les filtres"
          >
            <RotateCcw size={14} />
            Réinitialiser
          </button>
        )}
      </div>

      <div className="filters-content">
        <div className="filter-group">
          <label htmlFor="category-filter">Catégorie</label>
          <select
            id="category-filter"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status-filter">Statut</label>
          <select
            id="status-filter"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">Tous les statuts</option>
            <option value="active">Actif</option>
            <option value="inactive">Inactif</option>
            <option value="discontinued">Discontinué</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-by">Trier par</label>
          <select
            id="sort-by"
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          >
            <option value="name">Nom</option>
            <option value="price">Prix</option>
            <option value="stock">Stock</option>
            <option value="category">Catégorie</option>
            <option value="createdAt">Date de création</option>
            <option value="updatedAt">Dernière modification</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-order">Ordre</label>
          <select
            id="sort-order"
            value={filters.sortOrder}
            onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
          >
            <option value="asc">Croissant</option>
            <option value="desc">Décroissant</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;