import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:5000'; // Replace with your backend URL

export const getUser = () => axios.get('/api/user');
export const login = (data) => axios.post('/api/login', data);
export const register = (data) => axios.post('/api/register', data);
export const forgotPassword = (data) => axios.post('/api/forgot-password', data);
export const resetPassword = (token, data) => axios.post('/api/reset-password/${token}', data);
export const createListing = (data) => axios.post('/api/listings', data);
export const getListings = (params) => axios.get('/api/listings', { params });
export const getListingById = (id) => axios.get('/api/listings/${id}');
export const getStats = () => axios.get('/api/stats');
export const getHistory = () => axios.get('/api/history');
export const updateProfile = (data) => axios.put('/api/profile', data);
export const getNotifications = () => axios.get('/api/notifications');
// Add more: getDonations, proposeBarter, etc.