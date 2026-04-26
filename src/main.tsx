import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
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
import { useAxiosPrivate, runSessionRefresh } from './utils/Url';
import { useEffect, useState } from 'react';

const AxiosInterceptor = () => {
  useAxiosPrivate();
  return null;
};

const CallingRefreshRoute = () => {
  const [isRefreshing, setIsRefreshing] = useState(true);

  useEffect(() => {
    async function reloadVerifyUser() {
      try {
        await runSessionRefresh();
        // runSessionRefresh updates Redux; cookie session restored for F5
      } catch (error: unknown) {
        try {
          localStorage.setItem("loginSuccessStatus", "false");
          localStorage.setItem("isLoggedIn", "false");
        } catch {
          // ignore
        }
        const status = (error as { response?: { status?: number } })?.response?.status;
        if (status === 401) {
          // No valid refresh cookie (signed out) — not an app error; no noisy logging
        } else {
          console.error("Session refresh failed:", error);
        }
      } finally {
        setIsRefreshing(false);
      }
    }

    void reloadVerifyUser();
  }, []);

  if (isRefreshing) return null;

  return (
    <>
      <AxiosInterceptor />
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

reportWebVitals();
