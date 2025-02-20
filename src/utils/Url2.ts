import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

//export const HOST_URL2 = 'http://103.12.1.132:8164/api/';
export const HOST_URL = 'http://103.12.1.132:8166/api/';
// export const HOST_URL2 = 'https://vtsnew.mssplonline.com:8130/api/';
//export const HOST_URL = 'https://localhost:7237/api/';

const api2 = axios.create({
  baseURL: HOST_URL,
});

api2.interceptors.request.use(
  (config) => {
    const tokenWithQuotes = sessionStorage.getItem('token');

const token = tokenWithQuotes?.replace(/^"(.*)"$/, '$1');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api2.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      
      //Logout();
    }
    return Promise.reject(error);
  }
);






export default api2;


