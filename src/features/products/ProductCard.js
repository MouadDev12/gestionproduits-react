import React from 'react';
import { Edit2, Trash2, Package, DollarSign, Hash } from 'lucide-react';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'inactive': return 'status-inactive';
      case 'discontinued': return 'status-discontinued';
      default: return 'status-active';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'discontinued': return 'Discontinué';
      default: return 'Actif';
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return 'out-of-stock';
    if (stock <= 5) return 'low-stock';
    return 'in-stock';
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <div className="product-title">
          <h3>{product.name}</h3>
          <span className={`status-badge ${getStatusColor(product.status)}`}>
            {getStatusText(product.status)}
          </span>
        </div>
        <div className="product-actions">
          <button 
            className="btn-icon btn-edit"
            onClick={() => onEdit(product)}
            title="Modifier"
          >
            <Edit2 size={16} />
          </button>
          <button 
            className="btn-icon btn-delete"
            onClick={() => onDelete(product.id)}
            title="Supprimer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="product-info">
        <div className="info-item">
          <Hash size={14} />
          <span className="label">SKU:</span>
          <span className="value">{product.sku}</span>
        </div>
        
        <div className="info-item">
          <DollarSign size={14} />
          <span className="label">Prix:</span>
          <span className="value price">{product.price.toFixed(2)} €</span>
        </div>
        
        <div className="info-item">
          <Package size={14} />
          <span className="label">Stock:</span>
          <span className={`value stock ${getStockStatus(product.stock)}`}>
            {product.stock} unités
          </span>
        </div>
      </div>

      <div className="product-description">
        <p>{product.description}</p>
      </div>

      <div className="product-meta">
        <div className="category-tag">
          {product.category}
        </div>
        <div className="dates">
          <small>Créé: {product.createdAt}</small>
          {product.updatedAt !== product.createdAt && (
            <small>Modifié: {product.updatedAt}</small>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;