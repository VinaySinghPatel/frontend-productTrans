import axios from 'axios';
import { localStorageUtils } from './utils/localStorage';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const authToken = localStorageUtils.getAuthToken();
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// User APIs
export const userAPI = {
  signup: async (userData) => {
    console.log('🚀 Signup API Call:', { endpoint: '/user/sign-up', data: userData });
    const response = await api.post('/user/sign-up', userData);
    console.log('✅ Signup API Response:', response.data);
    return response;
  },
  login: async (credentials) => {
    console.log('🚀 Login API Call:', { endpoint: '/user/Login', data: credentials });
    const response = await api.post('/user/Login', credentials);
    console.log('✅ Login API Response:', response.data);
    return response;
  },
  getProfile: async () => {
    const userId = localStorageUtils.getUserId();
    console.log('🚀 Get Profile API Call:', { endpoint: `/user/GetUserData/${userId}`, userId });
    const response = await api.get(`/user/GetUserData/${userId}`);
    console.log('✅ Get Profile API Response:', response.data);
    return response;
  },
};

// Product APIs
export const productAPI = {
  getAllProducts: async () => {
    console.log('🚀 Get All Products API Call:', { endpoint: '/prod/all-product' });
    const response = await api.get('/prod/all-product');
    console.log('✅ Get All Products API Response:', response.data);
    return response;
  },
};

// Question APIs
export const questionAPI = {
  getQuestionsByProduct: async () => {
    const productId = localStorageUtils.getProductId();
    console.log('🚀 Get Questions API Call:', { endpoint: `/questions/all-ques/${productId}`, productId });
    const response = await api.get(`/questions/all-ques/${productId}`);
    console.log('✅ Get Questions API Response:', response.data);
    return response;
  },
};

// Response APIs
export const responseAPI = {
  submitResponse: async (responseData) => {
    console.log('🚀 Submit Response API Call:', { endpoint: '/response/give-response', data: responseData });
    const response = await api.post('/response/give-response', responseData);
    console.log('✅ Submit Response API Response:', response.data);
    return response;
  },
  downloadPDF: async () => {
    const userId = localStorageUtils.getUserId();
    console.log('🚀 Download PDF API Call:', { endpoint: `/response/user/responses/pdf/${userId}`, userId });
    const response = await api.get(`/response/user/responses/pdf/${userId}`, {
      responseType: 'blob',
    });
    console.log('✅ Download PDF API Response:', response.data);
    return response;
  },
};

export default api; 