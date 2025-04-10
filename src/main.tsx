import ReactDOM from 'react-dom/client';
import { Provider, useDispatch } from 'react-redux';
import App from './App';
import { store } from './redux/store';
import reportWebVitals from './reportWebVitals';
import 'primereact/resources/themes/lara-light-indigo/theme.css';   
import 'primereact/resources/primereact.css';
import { I18nextProvider } from 'react-i18next';
import { ThemeProvider, CssBaseline } from "@mui/material";
import i18n from './i18n';
import theme from './components/Theme/theme';

import './index.css';
import api, { useAxiosPrivate } from './utils/Url';
import { useEffect, useState } from 'react';
import { addAuthData, addSaaSLoginToken } from './redux/features/authSlice';

const AxiosInterceptor = () => {
  useAxiosPrivate(); // ✅ Runs once when app loads
  return null; // No UI rendering
};

const CallingRefreshRoute = () => {
  const dispatch = useDispatch();
  const [isRefreshing, setIsRefreshing] = useState(true); // Track refresh status

  useEffect(() => {
    async function reloadVerifyUser() {
      try {
        console.log("🔄 Refreshing Token...");
        const response: any = await api.post("/v2/auth/refresh"); // Step 1: Run refresh API
        

        if (response?.data?.data?.token) {
          console.log("✅ Token Refreshed!", response.data.data.token);
          dispatch(addAuthData(response.data.data)); // Step 2: Save token
          dispatch(addSaaSLoginToken({accessToken:response.data.data.token}));
          const path = sessionStorage.getItem("currentPath");
          
          // 
          // window.dispatchEvent(new Event("permissionsUpdated"))
        }
      } catch (error) {
        localStorage.setItem("loginSuccessStatus", "false");
        localStorage.setItem("isLoggedIn", "false");
        console.error("❌ Refresh Token Failed:", error);
      }
      setIsRefreshing(false); // Step 3: Now API calls can start
    }

    reloadVerifyUser();
  }, []);

  if (isRefreshing) return null; // 🚀 Step 4: Block rendering until refresh completes

  return (
    <>
      <AxiosInterceptor /> {/* ✅ Now runs after refresh is complete */}
      <App />
    </>
  );
};

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <Provider store={store}>
    <I18nextProvider i18n={i18n}>
      <ThemeProvider theme={theme}>

      <CssBaseline />
      <CallingRefreshRoute />
      </ThemeProvider>

    </I18nextProvider>
  </Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
