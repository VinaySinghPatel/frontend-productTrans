// localStorage utility functions

export const localStorageUtils = {
  // User related storage
  setUserData: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('userId', userData.dataa);
    localStorage.setItem('authToken', userData.Authtoken);
    console.log('💾 localStorage - User data saved:', {
      userId: userData.dataa,
      authToken: userData.Authtoken
    });
  },

  getUserData: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getUserId: () => {
    return localStorage.getItem('userId');
  },

  getAuthToken: () => {
    return localStorage.getItem('authToken');
  },

  // Product related storage
  setSelectedProduct: (product) => {
    localStorage.setItem('productId', product._id);
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    console.log('💾 localStorage - Product data saved:', {
      productId: product._id,
      productName: product.name
    });
  },

  getSelectedProduct: () => {
    const product = localStorage.getItem('selectedProduct');
    return product ? JSON.parse(product) : null;
  },

  getProductId: () => {
    return localStorage.getItem('productId');
  },

  // Clear all data (logout)
  clearAll: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    localStorage.removeItem('authToken');
    localStorage.removeItem('productId');
    localStorage.removeItem('selectedProduct');
    console.log('🗑️ localStorage - All data cleared');
  },

  // Check if user is logged in
  isLoggedIn: () => {
    return !!localStorage.getItem('authToken');
  }
}; 