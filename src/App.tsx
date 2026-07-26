import React from 'react';
import { ToastContainer } from 'react-toastify';
import { useSelector, useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
import DocumentMeta from 'react-document-meta';
import 'react-toastify/dist/ReactToastify.css';
// Component ****************************************************
import ErrorBoundary from './components/helpers/ErrorHandler';
import Loading from './components/layout/common/Loading';
import ScrollTop from './components/helpers/ScrollTop';
// Routes ********************************************************
import AppRoutes from './components/routes';
import 'bootstrap';
// Api ***********************************************************
import GetAuthRefresh from './components/api/GetAuthRefresh';
// Redux *********************************************************
import { setAuth } from './components/redux/reducers/user';
import { RootState } from './components/redux/reducers';

function App() {
  // REDUX-HOOK ***************************************
  const { metaData } = useSelector((state: RootState) => state.page);
  // STATE *************************************************
  const userToken = Cookies.get('user');
  const [token, setToken] = React.useState(userToken);
  const dispatch = useDispatch();
  // react state hooks **********************************
  const [checked, setChecked] = React.useState(false);
  // SET INITIAL STATE ***********************************
  const inisializeLanding = async () => {
    // کنترل توکن کاربر
    const userToken = Cookies.get('user');
    const refreshToken = Cookies.get('refreshToken');
    if (userToken && userToken !== 'undefined') {
      const result = await GetAuthRefresh(userToken, refreshToken);
      if (result.status === 200) {
        Cookies.set('user', userToken, { expires: 7 });
        Cookies.set('refreshToken', result.data.refreshToken, { expires: 7 });
        dispatch(
          setAuth({
            token: userToken,
            refreshToken: result.data.refreshToken,
            userInfo: result.data.userInfo,
            permissions: result.data.permissions,
            isAuthenticated: true,
          }),
        );
        setToken(userToken);
      } else {
        Cookies.remove('user');
        dispatch(
          setAuth({
            token: null,
            refreshToken: null,
            userInfo: null,
            isAuthenticated: false,
          }),
        );
      }
    }
    setChecked(true);
  };
  // UseEffect *******************************************
  React.useEffect(() => {
    inisializeLanding();
  }, []);

  return (
    <ErrorBoundary>
      <DocumentMeta {...metaData}>
        <Loading />
        <ScrollTop>{checked ? <AppRoutes /> : null}</ScrollTop>
        <ToastContainer/>
      </DocumentMeta>
    </ErrorBoundary>
  );
}

export default App;
