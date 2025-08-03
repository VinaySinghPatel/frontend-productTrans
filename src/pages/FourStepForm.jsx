import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { responseAPI } from '../api';
import QuestionPhase from '../components/QuestionPhase';
import SubmitSuccess from '../components/SubmitSuccess';
import { localStorageUtils } from '../utils/localStorage';

const FourStepForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('questions');
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    // Get product from navigation state
    if (location.state?.product) {
      setProduct(location.state.product);
    } else {
      navigate('/home');
      return;
    }

    // Get user from localStorage
    if (!localStorageUtils.isLoggedIn()) {
      navigate('/login');
      return;
    }

    try {
      const userData = localStorageUtils.getUserData();
      setUser(userData);
    } catch (error) {
      console.error('Error loading user data:', error);
      localStorageUtils.clearAll();
      navigate('/login');
    }
  }, [location, navigate]);

  const handleQuestionsComplete = async (answers) => {
    setSubmitting(true);
    setSubmissionError('');

    try {
      // Get userId and productId from localStorage
      const userId = localStorageUtils.getUserId();
      const productId = localStorageUtils.getProductId();
      
      console.log('🔍 FourStepForm - localStorage values:', {
        userId: userId,
        productId: productId,
        allLocalStorage: {
          user: localStorage.getItem('user'),
          userId: localStorage.getItem('userId'),
          productId: localStorage.getItem('productId'),
          selectedProduct: localStorage.getItem('selectedProduct')
        },
        userObject: user,
        productObject: product
      });
      
      console.log('📤 FourStepForm - Preparing submission data:', {
        productId,
        userId,
        userName: user.name,
        answersCount: answers.length
      });

      // Use fallback values if localStorage is empty
      const finalProductId = productId || product._id;
      const finalUserId = userId || user.dataa || user._id;
      
      const responseData = {
        productId: finalProductId,
        userId: finalUserId,
        userName: user.name || 'User',
        answers: answers
      };

      console.log('📤 FourStepForm - Final submission data:', responseData);
      console.log('📤 FourStepForm - Values used:', {
        finalProductId,
        finalUserId,
        userName: user.name || 'User'
      });

      // Validate required fields
      if (!responseData.productId || !responseData.userId || !responseData.userName) {
        throw new Error('Missing required fields: productId, userId, or userName');
      }

      if (!responseData.answers || responseData.answers.length === 0) {
        throw new Error('No answers provided');
      }

      const response = await responseAPI.submitResponse(responseData);
      
      // Store response ID for PDF download
      localStorage.setItem('lastResponseId', response.data._id);
      
      setCurrentStep('success');
    } catch (error) {
      console.error('❌ FourStepForm - Submission error:', error);
      console.error('❌ FourStepForm - Error response:', error.response?.data);
      setSubmissionError(error.response?.data?.message || 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/home');
  };

  const handleLogout = () => {
    // Clear all localStorage data
    localStorageUtils.clearAll();
    console.log('User logged out successfully. All data cleared from localStorage.');
    navigate('/login');
  };

  if (!product || !user) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (submitting) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-dark" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Submitting your application...</p>
        </div>
      </div>
    );
  }

  if (currentStep === 'success') {
    return (
      <SubmitSuccess 
        userId={user._id}
        userName={user.name}
        productName={product.name}
      />
    );
  }

  return (
    <div className="min-vh-100 bg-secondary">
      {/* Enhanced Header */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-dark shadow-lg">
        <div className="container">
          <div className="navbar-nav">
            <button 
              className="btn btn-outline-light me-3 shadow-custom"
              onClick={handleBackToHome}
            >
              <i className="fas fa-arrow-left me-2"></i>
              Back to Home
            </button>
          </div>
          
          <span className="navbar-brand fw-bold d-flex align-items-center">
            <i className="fas fa-file-alt me-2 text-warning"></i>
            Application for {product.name}
          </span>
          
          <div className="navbar-nav ms-auto d-flex align-items-center">
            {/* User Profile */}
            <div className="nav-item dropdown me-3">
              <a 
                className="nav-link dropdown-toggle d-flex align-items-center" 
                href="#" 
                role="button" 
                data-bs-toggle="dropdown"
              >
                <div className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-2 shadow-custom" 
                     style={{ width: '36px', height: '36px' }}>
                  <i className="fas fa-user"></i>
                </div>
                <span className="fw-semibold">{user.name}</span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0">
                <li>
                  <a className="dropdown-item d-flex align-items-center" href="#">
                    <i className="fas fa-user-circle me-2 text-primary"></i>
                    Profile
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <a className="dropdown-item d-flex align-items-center" href="#" onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt me-2 text-danger"></i>
                    Sign Out
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Standalone Logout Button */}
            <button 
              className="btn btn-outline-light btn-sm shadow-custom"
              onClick={handleLogout}
              title="Sign Out"
            >
              <i className="fas fa-sign-out-alt me-1"></i>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Error Display */}
      {submissionError && (
        <div className="container mt-3">
          <div className="alert alert-danger" role="alert">
            {submissionError}
            <button 
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={() => setSubmissionError('')}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Question Phase */}
      <QuestionPhase 
        productId={product._id}
        onComplete={handleQuestionsComplete}
      />
    </div>
  );
};

export default FourStepForm; 