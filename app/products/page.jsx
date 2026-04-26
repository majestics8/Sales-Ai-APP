"use client"
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Modal States
  const [modalType, setModalType] = useState(null); // 'add', 'edit', 'delete'
  const [activeItem, setActiveItem] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [inputPrice, setInputPrice] = useState('');
  const [inputStock, setInputStock] = useState('');
  const [inputCategory, setInputCategory] = useState('');

  useEffect(() => {
    setMounted(true);
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=20');
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  const openAddModal = () => {
      setInputValue('');
      setInputPrice('');
      setInputStock('');
      setInputCategory('');
      setModalType('add');
  };

  const openEditModal = (product) => {
      setActiveItem(product);
      setInputPrice(product.price.toString());
      setModalType('edit');
  };

  const openDeleteModal = (product) => {
      setActiveItem(product);
      setModalType('delete');
  };

  const closeModal = () => {
      setModalType(null);
      setActiveItem(null);
  };

  const handleConfirmAction = () => {
      if (modalType === 'add') {
          if (!inputValue.trim()) return;
          const price = parseFloat(inputPrice) || 19.99;
          const stock = parseInt(inputStock) || 0;
          const category = inputCategory.trim() || 'Custom';
          
          const newProduct = {
              id: Date.now(),
              title: inputValue,
              category: category,
              stock: stock,
              price: price,
              rating: 5.0,
              thumbnail: "https://via.placeholder.com/150"
          };
          setProducts([newProduct, ...products]);
      } 
      else if (modalType === 'edit' && activeItem) {
          const newPrice = parseFloat(inputPrice);
          if (newPrice) {
              setProducts(products.map(p => p.id === activeItem.id ? { ...p, price: newPrice } : p));
          }
      } 
      else if (modalType === 'delete' && activeItem) {
          setProducts(products.filter(p => p.id !== activeItem.id));
      }
      closeModal();
  };

  const bestSellers = products.slice(0, 2);

  const modalOverlayStyle = {
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 99999
  };
  const modalBoxStyle = {
      backgroundColor: 'var(--panel-bg)', border: '1px solid var(--border-color)',
      borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '400px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
  };
  const inputStyle = {
      width: '100%', padding: '12px', marginTop: '8px', marginBottom: '16px',
      backgroundColor: 'var(--input-bg)', border: '1px solid var(--border-color)',
      borderRadius: '8px', color: 'var(--text-primary)', outline: 'none'
  };

  const modalContent = modalType && (
      <div style={modalOverlayStyle}>
          <div style={modalBoxStyle} className="fade-in">
              <h3 style={{ marginBottom: '16px', marginTop: 0 }}>
                  {modalType === 'add' ? 'Add New Product' : 
                   modalType === 'edit' ? 'Edit Price' : 'Confirm Deletion'}
              </h3>

              {modalType === 'add' && (
                  <>
                      <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Product Name</label>
                      <input type="text" placeholder="e.g. Wireless Mouse" value={inputValue} onChange={(e) => setInputValue(e.target.value)} style={inputStyle} autoFocus />
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                          <div>
                              <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Category</label>
                              <input type="text" placeholder="e.g. Electronics" value={inputCategory} onChange={(e) => setInputCategory(e.target.value)} style={inputStyle} />
                          </div>
                          <div>
                              <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Stock Qty</label>
                              <input type="number" placeholder="50" min="0" value={inputStock} onChange={(e) => setInputStock(e.target.value)} style={inputStyle} />
                          </div>
                      </div>
                      
                      <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Price ($)</label>
                      <input type="number" placeholder="29.99" value={inputPrice} onChange={(e) => setInputPrice(e.target.value)} style={inputStyle} />
                  </>
              )}

              {modalType === 'edit' && (
                  <>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Editing price for <strong>{activeItem?.title}</strong></p>
                      <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>New Price ($)</label>
                      <input type="number" value={inputPrice} onChange={(e) => setInputPrice(e.target.value)} style={inputStyle} autoFocus />
                  </>
              )}

              {modalType === 'delete' && (
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                      Are you absolutely sure you want to delete <strong>{activeItem?.title}</strong>? This action cannot be undone.
                  </p>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                  <button onClick={closeModal} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>Cancel</button>
                  <button onClick={handleConfirmAction} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: modalType === 'delete' ? 'var(--danger)' : 'var(--primary)', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>
                      {modalType === 'delete' ? 'Delete' : 'Confirm'}
                  </button>
              </div>
          </div>
      </div>
  );

  return (
    <div className="fade-in">
      {mounted && modalContent && createPortal(modalContent, document.body)}

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
        <h2>Product Inventory</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isLoading && (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid var(--primary)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }}></div>
                    Syncing...
                </div>
            )}
            <button className="btn-primary" onClick={openAddModal}>
              <i className="ph ph-plus"></i> Add Product
            </button>
        </div>
      </div>
      
      {!isLoading && bestSellers.length > 0 && (
          <>
            <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Best Selling Items</h3>
            <div className="grid-cards" style={{ marginBottom: '32px' }}>
                {bestSellers.map(product => (
                    <div key={product.id} className="stat-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, background: 'rgba(255,255,255,0.05)' }}>
                            <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '1.1rem', wordBreak: 'break-word', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.title}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                                <span style={{ color: 'var(--accent)' }}>★ {product.rating}</span> &bull; {Math.floor(product.stock * 3.5)} units sold
                            </div>
                        </div>
                    </div>
                ))}
            </div>
          </>
      )}

      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
            <table>
            <thead>
                <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {isLoading ? (
                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>Loading products...</td></tr>
                ) : (
                    products.map(product => {
                        let stockStatus = <span style={{ color: 'var(--success)' }}>In Stock ({product.stock})</span>;
                        if (product.stock < 10) stockStatus = <span style={{ color: 'var(--danger)' }}>Low Stock ({product.stock})</span>;
                        if (product.stock === 0) stockStatus = <span style={{ color: 'var(--danger)' }}>Out of Stock (0)</span>;

                        return (
                            <tr key={product.id}>
                                <td style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <img src={product.thumbnail} style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover', background: 'rgba(255,255,255,0.05)' }} />
                                    <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '300px' }}>{product.title}</div>
                                </td>
                                <td style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{product.category}</td>
                                <td>{stockStatus}</td>
                                <td>${product.price.toFixed(2)}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="icon-btn" style={{ width: '32px', height: '32px', color: 'var(--primary)' }} onClick={() => openEditModal(product)}>
                                            <i className="ph ph-note-pencil"></i>
                                        </button>
                                        <button className="icon-btn" style={{ width: '32px', height: '32px', color: 'var(--danger)' }} onClick={() => openDeleteModal(product)}>
                                            <i className="ph ph-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })
                )}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}
