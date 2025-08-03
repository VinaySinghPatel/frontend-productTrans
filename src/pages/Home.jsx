import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductSelection from '../components/ProductSelection';
import { localStorageUtils } from '../utils/localStorage';
import { userAPI } from '../api';

const Home = () => {
  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    if (!localStorageUtils.isLoggedIn()) {
      navigate('/login');
      return;
    }

    try {
      const userData = localStorageUtils.getUserData();
      setUser(userData);
      fetchProfileData();
    } catch (error) {
      console.error('Error loading user data:', error);
      localStorageUtils.clearAll();
      navigate('/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const fetchProfileData = async () => {
    setProfileLoading(true);
    try {
      const response = await userAPI.getProfile();
      console.log('📋 Home - Profile data loaded:', response.data);
      setProfileData(response.data);
    } catch (error) {
      console.error('❌ Home - Error loading profile data:', error);
    } finally {
      setProfileLoading(false);
    }
  };

  const handleProductSelect = (product) => {
    navigate('/form', { state: { product } });
  };

  const handleLogout = () => {
    // Clear all localStorage data
    localStorageUtils.clearAll();
    console.log('User logged out successfully. All data cleared from localStorage.');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-secondary">
      {/* Enhanced Header */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-dark shadow-lg">
        <div className="container">
          <a className="navbar-brand fw-bold d-flex align-items-center" href="/home">
            <i className="fas fa-briefcase me-2 text-warning"></i>
            Job Application Portal
          </a>
          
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
                <span className="fw-semibold">{user?.name || 'User'}</span>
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

      {/* Enhanced Welcome Section */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Welcome Header */}
            <div className="text-center mb-5">
              <div className="bg-gradient-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4 shadow-lg" 
                   style={{ width: '100px', height: '100px' }}>
                <i className="fas fa-user-tie fa-3x text-white"></i>
              </div>
              <h1 className="fw-bold text-white mb-3 display-4">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-white fs-5 mb-0">
                Ready to take the next step in your career? Select a company below to begin your application.
              </p>
            </div>

            {/* Enhanced User Profile Card */}
            <div className="card shadow-custom-lg border-0 mb-5 bg-white">
              <div className="card-body p-5">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <div className="d-flex align-items-center mb-4">
                      <div className="bg-gradient-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3 shadow-custom" 
                           style={{ width: '50px', height: '50px' }}>
                        <i className="fas fa-user-tie fa-lg"></i>
                      </div>
                      <div>
                        <h4 className="fw-bold text-dark mb-1">Your Profile</h4>
                        <p className="text-dark mb-0">Account Information</p>
                      </div>
                    </div>
                    
                    {profileLoading ? (
                      <div className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="text-dark mt-3">Loading profile data...</p>
                      </div>
                    ) : (
                      <div className="row g-4">
                        <div className="col-sm-6">
                          <div className="bg-light rounded p-3">
                            <label className="text-dark small fw-semibold mb-2 d-block">
                              <i className="fas fa-user me-1"></i>Full Name
                            </label>
                            <p className="fw-semibold text-dark mb-0">{profileData?.name || user?.name || 'N/A'}</p>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="bg-light rounded p-3">
                            <label className="text-dark small fw-semibold mb-2 d-block">
                              <i className="fas fa-envelope me-1"></i>Email Address
                            </label>
                            <p className="fw-semibold text-dark mb-0">{profileData?.email || user?.email || 'N/A'}</p>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="bg-light rounded p-3">
                            <label className="text-dark small fw-semibold mb-2 d-block">
                              <i className="fas fa-at me-1"></i>Username
                            </label>
                            <p className="fw-semibold text-dark mb-0">{profileData?.username || user?.username || 'N/A'}</p>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="bg-light rounded p-3">
                            <label className="text-dark small fw-semibold mb-2 d-block">
                              <i className="fas fa-phone me-1"></i>Mobile Number
                            </label>
                            <p className="fw-semibold text-dark mb-0">{profileData?.mobilenumber || user?.mobilenumber || 'N/A'}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="bg-gradient-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center shadow-custom-lg" 
                         style={{ width: '100px', height: '100px' }}>
                      <i className="fas fa-user-tie fa-2x"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Selection */}
            <ProductSelection onProductSelect={handleProductSelect} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 