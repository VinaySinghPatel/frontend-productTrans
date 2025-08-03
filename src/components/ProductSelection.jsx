import React, { useState, useEffect } from 'react';
import { productAPI } from '../api';
import { localStorageUtils } from '../utils/localStorage';

const ProductSelection = ({ onProductSelect }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  const handleProceed = () => {
    if (selectedProduct) {
      // Save selected product using utility function
      localStorageUtils.setSelectedProduct(selectedProduct);
      console.log('💾 Product Selection - Data saved to localStorage:', {
        productId: selectedProduct._id,
        productName: selectedProduct.name,
        productData: selectedProduct
      });
      onProductSelect(selectedProduct);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-dark">Loading companies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
          <button 
            className="btn btn-primary" 
            onClick={fetchProducts}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="text-center mb-5 fade-in-up">
            <div className="bg-gradient-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4 shadow-custom" 
                 style={{ width: '80px', height: '80px' }}>
              <i className="fas fa-building fa-2x text-white"></i>
            </div>
            <h2 className="fw-bold text-white mb-3 display-5">Select a Company</h2>
            <p className="text-white fs-5">Choose the company you'd like to apply for</p>
          </div>

                    <div className="row g-4">
            {products.map((product, index) => (
              <div key={product._id} className="col-md-6 col-lg-4 fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div 
                  className={`card h-100 cursor-pointer border-0 shadow-custom ${
                    selectedProduct?._id === product._id 
                      ? 'border-success border-3 shadow-custom-lg bg-success bg-opacity-10' 
                      : 'shadow-custom bg-white'
                  }`}
                  onClick={() => handleProductSelect(product)}
                  style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                >
                  <div className="card-body p-0">
                    {/* Header with gradient */}
                    <div className={`p-4 text-center ${
                      selectedProduct?._id === product._id 
                        ? 'bg-gradient-primary text-white' 
                        : 'bg-light'
                    }`}>
                      <div className={`rounded-circle d-inline-flex align-items-center justify-content-center shadow-custom mb-3 ${
                        selectedProduct?._id === product._id 
                          ? 'bg-white text-primary' 
                          : 'bg-gradient-primary text-white'
                      }`} 
                           style={{ width: '60px', height: '60px' }}>
                        <i className="fas fa-building fa-lg"></i>
                      </div>
                      <h5 className="card-title fw-bold mb-2 text-dark">
                        {product.name || 'Company Name'}
                      </h5>
                      {selectedProduct?._id === product._id && (
                        <span className="badge bg-white text-primary px-3 py-2">
                          <i className="fas fa-check me-2"></i>Selected
                        </span>
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className="p-4">
                      <p className="card-text text-dark mb-0">
                        {product.description || 'Click to select this company'}
                      </p>
                    </div>
                    
                    {/* Footer */}
                    <div className="p-3 bg-light border-top">
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-dark">
                          <i className="fas fa-calendar me-1"></i>
                          Active
                        </small>
                        <small className="text-dark">
                          <i className="fas fa-users me-1"></i>
                          Hiring
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedProduct && (
            <div className="text-center mt-5 fade-in-up">
              <button
                className="btn btn-success btn-lg px-5 shadow-custom text-white"
                onClick={handleProceed}
              >
                <i className="fas fa-arrow-right me-2"></i>
                Proceed with {selectedProduct.name}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductSelection; 