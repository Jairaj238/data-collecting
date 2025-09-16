import axios from 'axios';


const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || '/api' });


// Request interceptor to attach token
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});


export const authSignup = (payload) => API.post('/auth/signup', payload);
export const authLogin = (payload) => API.post('/auth/login', payload);
export const getMyProfile = () => API.get('/users/me');
export const updateProfile = (payload) => API.put('/users/me', payload);
export const searchStudents = (q) => API.get(`/users?search=${encodeURIComponent(q)}`);
export const getStudentById = (id) => API.get(`/users/${id}`);
export const getDashboard = () => API.get('/admin/dashboard');


export default API;