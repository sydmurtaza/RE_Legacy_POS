import React, { useState, useEffect } from 'react';
import { saleService } from '../services/saleService';
import { itemService } from '../services/itemService';
import { useToast } from '../hooks/useToast';
import { SearchIcon, AddIcon, RemoveIcon, DeleteIcon, CheckIcon, PrintIcon } from './Icons';
import './Sale.css';

const Sale = () => {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [saleResult, setSaleResult] = useState(null);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [itemTypeFilter, setItemTypeFilter] = useState('all');
  const toast = useToast();

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await itemService.getAvailableItems();
      setItems(data);
    } catch (error) {
      console.error('Error loading items:', error);
      setError('Failed to load items');
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemId.toString().includes(searchTerm);
    const matchesType = itemTypeFilter === 'all' || item.itemType === itemTypeFilter;
    return matchesSearch && matchesType && item.quantity > 0;
  });

  const addToCart = (item, qty = quantity) => {
    if (!item || qty < 1) return;
    
    if (item.quantity < qty) {
      toast.warning(`Only ${item.quantity} items available in stock`);
      return;
    }
    
    const existingItem = cart.find(cartItem => cartItem.itemId === item.itemId);
    
    if (existingItem) {
      const newQuantity = existingItem.quantity + qty;
      if (newQuantity > item.quantity) {
        toast.warning(`Cannot add more. Only ${item.quantity} items available in stock`);
        return;
      }
      setCart(cart.map(cartItem =>
        cartItem.itemId === item.itemId
          ? { ...cartItem, quantity: newQuantity }
          : cartItem
      ));
      toast.success(`Updated ${item.name} quantity to ${newQuantity}`);
    } else {
      setCart([...cart, {
        itemId: item.itemId,
        name: item.name,
        price: parseFloat(item.price),
        quantity: qty,
        itemType: item.itemType
      }]);
      toast.success(`Added ${item.name} to cart`);
    }
    
    setQuantity(1);
    setSelectedItem(null);
  };

  const updateCartQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(cart.map(item =>
      item.itemId === itemId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const removeFromCart = (itemId) => {
    const item = cart.find(i => i.itemId === itemId);
    setCart(cart.filter(item => item.itemId !== itemId));
    if (item) {
      toast.info(`Removed ${item.name} from cart`);
    }
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear the cart?')) {
      setCart([]);
      setCouponCode('');
      toast.info('Cart cleared');
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const processSale = async () => {
    if (cart.length === 0) {
      setError('Cart is empty. Please add items before processing sale.');
      return;
    }

    setLoading(true);
    setError('');
    setSaleResult(null);
    
    try {
      const saleData = {
        items: cart.map(item => ({
          itemId: item.itemId,
          quantity: item.quantity
        })),
        couponCode: couponCode || null
      };
      
      const result = await saleService.createSale(saleData);
      setSaleResult(result);
      setCart([]);
      setCouponCode('');
      setSearchTerm('');
      setItemTypeFilter('all');
      toast.success(`Sale completed! Transaction #${result.transactionId}`);
    } catch (error) {
      console.error('Error processing sale:', error);
      const errorMsg = error.response?.data?.message || 'Error processing sale. Please try again.';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const subtotal = calculateSubtotal();
  const itemTypes = ['all', ...new Set(items.map(item => item.itemType))];

  return (
    <div className="sale-container">
      <div className="sale-header">
        <h1>Point of Sale</h1>
        <p className="sale-subtitle">Process sales and transactions</p>
      </div>
      
      {error && <div className="error-message">{error}</div>}
      
      <div className="sale-layout">
        <div className="items-section">
          <div className="section-header">
            <h2>Items</h2>
            <div className="items-controls">
              <div className="search-input-wrapper">
                <SearchIcon />
                <input
                  type="text"
                  placeholder="Search items by name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <select
                value={itemTypeFilter}
                onChange={(e) => setItemTypeFilter(e.target.value)}
                className="filter-select"
              >
                {itemTypes.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="items-grid">
            {filteredItems.length === 0 ? (
              <div className="empty-items">
                <p>No items found</p>
              </div>
            ) : (
              filteredItems.map(item => (
                <div key={item.itemId} className="item-card">
                  <div className="item-info">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-type">{item.itemType}</p>
                    <div className="item-details">
                      <span className="item-price">${parseFloat(item.price).toFixed(2)}</span>
                      <span className="item-stock">Stock: {item.quantity}</span>
                    </div>
                  </div>
                  <button
                    className="add-item-button"
                    onClick={() => addToCart(item, 1)}
                    disabled={item.quantity === 0}
                  >
                    <AddIcon />
                    <span>Add to Cart</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
        
        <div className="cart-section">
          <div className="cart-header">
            <h2>Shopping Cart</h2>
            {cart.length > 0 && (
              <button onClick={clearCart} className="clear-cart-button">
                Clear Cart
              </button>
            )}
          </div>
          
          {cart.length === 0 ? (
            <div className="empty-cart">
              <svg className="empty-cart-icon" viewBox="0 0 100 100" fill="none">
                <path d="M30 30L25 15H10M30 30L70 30L75 15H25M30 30L28 45H72L70 30M28 45L25 85H75L72 45M35 55V80M50 55V80M65 55V80" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p>Your cart is empty</p>
              <p className="empty-cart-subtitle">Add items from the left to get started</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.itemId} className="cart-item">
                    <div className="cart-item-info">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <p className="cart-item-type">{item.itemType}</p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button
                          onClick={() => updateCartQuantity(item.itemId, item.quantity - 1)}
                          className="quantity-button"
                        >
                          <RemoveIcon />
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.itemId, item.quantity + 1)}
                          className="quantity-button"
                        >
                          <AddIcon />
                        </button>
                      </div>
                      <div className="cart-item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.itemId)}
                        className="remove-item-button"
                      >
                        <DeleteIcon />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <div className="coupon-section">
                  <label>Coupon Code (Optional)</label>
                  <div className="coupon-input-group">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter coupon code"
                      className="coupon-input"
                    />
                  </div>
                </div>
                
                <div className="totals-section">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span className="total-value">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="total-row final">
                    <span>Total Items:</span>
                    <span className="total-value">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                </div>
                
                <button
                  className="process-sale-button"
                  onClick={processSale}
                  disabled={loading || cart.length === 0}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckIcon />
                      <span>Process Sale</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      {saleResult && (
        <div className="sale-result-modal">
        <div className="sale-result-content">
          <div className="success-icon">
            <svg viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" fill="#48bb78" opacity="0.2"/>
              <circle cx="50" cy="50" r="35" fill="#48bb78"/>
              <path d="M35 50L45 60L65 40" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2>Sale Completed Successfully!</h2>
            <div className="sale-details">
              <div className="detail-row">
                <span>Transaction ID:</span>
                <strong>#{saleResult.transactionId}</strong>
              </div>
              <div className="detail-row">
                <span>Subtotal:</span>
                <span>${parseFloat(saleResult.subtotal).toFixed(2)}</span>
              </div>
              {parseFloat(saleResult.discount) > 0 && (
                <div className="detail-row discount">
                  <span>Discount:</span>
                  <span>-${parseFloat(saleResult.discount).toFixed(2)}</span>
                </div>
              )}
              <div className="detail-row">
                <span>Tax:</span>
                <span>${parseFloat(saleResult.tax).toFixed(2)}</span>
              </div>
              <div className="detail-row total">
                <span>Total:</span>
                <strong>${parseFloat(saleResult.total).toFixed(2)}</strong>
              </div>
            </div>
            <div className="result-actions">
              <button onClick={() => window.print()} className="print-button">
                <PrintIcon />
                <span>Print Receipt</span>
              </button>
              <button onClick={() => setSaleResult(null)} className="new-sale-button">
                New Sale
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sale;
