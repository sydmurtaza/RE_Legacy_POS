import React from 'react';
import './LoadingSkeleton.css';

export const StatCardSkeleton = () => (
  <div className="skeleton stat-card-skeleton">
    <div className="skeleton-icon"></div>
    <div className="skeleton-content">
      <div className="skeleton-line short"></div>
      <div className="skeleton-line long"></div>
    </div>
  </div>
);

export const TableRowSkeleton = () => (
  <div className="skeleton table-row-skeleton">
    <div className="skeleton-line"></div>
    <div className="skeleton-line"></div>
    <div className="skeleton-line"></div>
    <div className="skeleton-line"></div>
  </div>
);

export const ItemCardSkeleton = () => (
  <div className="skeleton item-card-skeleton">
    <div className="skeleton-line title"></div>
    <div className="skeleton-line subtitle"></div>
    <div className="skeleton-line button"></div>
  </div>
);

export const CartItemSkeleton = () => (
  <div className="skeleton cart-item-skeleton">
    <div className="skeleton-content">
      <div className="skeleton-line"></div>
      <div className="skeleton-line short"></div>
    </div>
    <div className="skeleton-controls">
      <div className="skeleton-button"></div>
      <div className="skeleton-value"></div>
      <div className="skeleton-button"></div>
    </div>
  </div>
);

// Export individual skeleton components
export { StatCardSkeleton, TableRowSkeleton, ItemCardSkeleton, CartItemSkeleton };

