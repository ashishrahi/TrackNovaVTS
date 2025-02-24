import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';



export const HOST_URL = 'http://localhost:5000/api/';
export const Bot_URL = 'http://103.12.1.132:8171/';
export const NodeApi_URL = 'http://103.12.1.132:8204/api/';


export const Chat = axios.create({
  baseURL: Bot_URL,
});

export const Node = axios.create({
  baseURL: NodeApi_URL,
});


// const api = axios.create({
//   baseURL: HOST_URL,
// });
// updated code
const api = axios.create({
  baseURL: HOST_URL,
  headers: { "Content-Type" : "application/json" },
  withCredentials: true,
});


// export const axiosPrivate = axios.create({
//   baseURL: HOST_URL,
//   headers: { "Content-Type" : "application/json" },
//   withCredentials: true,
// })

// api.interceptors.request.use(
//   (config) => {
//     const tokenWithQuotes = sessionStorage.getItem('token');

// const token = tokenWithQuotes?.replace(/^"(.*)"$/, '$1');

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     if (error.response && error.response.status === 401) {
      
//       Logout();
//     }
//     return Promise.reject(error);
//   }
// );

// const api2 = axios.create({
//   baseURL: HOST_URL,
// });

// api2.interceptors.request.use(
//   (config) => {
//     const tokenWithQuotes = sessionStorage.getItem('token');

// const token = tokenWithQuotes?.replace(/^"(.*)"$/, '$1');

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// api2.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     if (error.response && error.response.status === 401) {
      
//       Logout();
//     }
//     return Promise.reject(error);
//   }
// );



function Logout() {
  
  localStorage.clear();
  sessionStorage.clear();
  toast.success("Token expired. Logging out...");
  const navigate=useNavigate();
  navigate("/");
}


export default api;


