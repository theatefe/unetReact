import React from 'react';
import { useNavigate } from "react-router-dom";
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
import GetWorkOrderInbox from './components/api/WorkOrderAssignment/Inbox';
// Redux *********************************************************
import { setAuth } from './components/redux/reducers/user';
import { setSignal } from './components/redux/reducers/signal';
import { RootState } from './components/redux/reducers';
// Signal-R *****************************************************
import { startSignalRConnection, stopSignalRConnection } from "./components/helpers/signalR";
// TOAST ************************************************
import * as toast from './components/ui/Toast';
import i18n from './i18n';

function App() {
  // REDUX-HOOK ***************************************
    const navigate = useNavigate();
  const { metaData } = useSelector((state: RootState) => state.page);
  const { auth } = useSelector((state: RootState) => state.userAuth);
  // STATE *************************************************
  const userToken = Cookies.get('user');
  const [token, setToken] = React.useState(userToken);
  const userId = auth?.userInfo?.id;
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
    navigate('/login');
    setChecked(true);
  };
  // GET INBOX COUNT *************************************
  const getInboxCount = async () => {
    if (token) {
      const result = await GetWorkOrderInbox(token);
      const unseen = (result.data.filter((item) => item.isSeen === false));
      dispatch(setSignal(unseen.length))
    }
  }
  // UseEffect *******************************************
  React.useEffect(() => {
    inisializeLanding();
    getInboxCount();
  }, []);
  React.useEffect(() => {
    const connect = async () => {
      await startSignalRConnection(userId, (workOrderId) => {
        console.log("✅ New Inbox Update:", workOrderId);
        if (workOrderId) {
          toast.SuccessNotify('یک دستورکار جدید دریافت شد')
          getInboxCount();
        }
      });
    };
    connect();

    return () => {
      stopSignalRConnection();
    };
  }, []);

  return (
    <ErrorBoundary>
      {/* <PwaUpdater notify={true} /> */}
      {/* {notifPermission ? <RequestForToken /> : null} */}
      <DocumentMeta {...metaData}>
        <Loading />
        <ScrollTop>{checked ? <AppRoutes /> : null}</ScrollTop>
        <ToastContainer/>
      </DocumentMeta>
    </ErrorBoundary>
  );
}

export default App;
