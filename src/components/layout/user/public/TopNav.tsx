import React from 'react';
import Cookies from 'js-cookie';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

// MUI ******************************************************************
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';

//**************************************************************************/
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import LocationIcon from '@mui/icons-material/PlaceOutlined';
import EquipmentIcon from '@mui/icons-material/SettingsOutlined';
import TimeLineIcon from '@mui/icons-material//BuildCircleOutlined';
import WorkOrderIcon from '@mui/icons-material/CallMade';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PeopleAltIcon from '@mui/icons-material/PeopleAltOutlined';
import TaskIcon from '@mui/icons-material/TaskAlt';
import CodeIcon from '@mui/icons-material/CodeOutlined';

// import Modals
import ChangePasswordModal from '../../../ui/modals/ChangePasswordModal';
// import APIs
import LogOutApi from '../../../api/LogOut';
// redux seters
import { RootState } from './../../../redux/reducers';
import { setAuth } from '../../../redux/reducers/user';


function TopNav(props) {
  const navigate = useNavigate();

  // redux hooks
  const { auth } = useSelector((state: RootState) => state.userAuth);
  //const permissions = auth.userInfo.permissions;
  const token = auth.token;
  const location = useLocation();
  const [openModal, setOpenModal] = React.useState(false);
  const [openUser, setOpenUser] = React.useState(false);
  const [openCompany, setOpenCompany] = React.useState(false);
  const [openLocation, setOpenLocation] = React.useState(false);
  const [openPart, setOpenPart] = React.useState(false);
  const [openMarket, setOpenMarket] = React.useState(false);
  const [openClass, setOpenClass] = React.useState(false);
  const [openPayment, setOpenPayment] = React.useState(false);
  const [openCode, setOpenCode] = React.useState(false);
  const [openPm, setOpenPm] = React.useState(false);
  const [UsersManagmentSetMenu, setUserManagmentSetMenu] = React.useState('');
  const dispatch = useDispatch();
  const openMenu = props.Open;
  const styleList = !openMenu
    ? { alignItems: 'center', display: 'contents' }
    : { alignItems: '', display: '' };
  // selected Menu ********************************
  const selectedMenu = (route) => {
    return location.pathname === route ? `panel-link-row` : null;
  };
  // Open Menu *************************************
  const handleClickCompany = () => {
    setOpenCompany(!openCompany);
  }
  const handleClickLocation = () => {
    setOpenLocation(!openLocation)
  }
  const handleClickPm = () => {
    setOpenPm(!openPm);
  }
  const handleClickMarket = () => {
    setOpenMarket(!openMarket);
  }
  const handleClickClass = () => {
    setOpenClass(!openClass);
  }
  const handleClickPayment = () => {
    setOpenPayment(!openPayment);
  }
  const handleClickCode = () => {
    setOpenCode(!openCode);
  }
  const handleClickUser = () => {
    setOpenUser(!openUser);
  }
  // logout ****************************************
  const logOut = async () => {
    const result = await LogOutApi(token);
    if (result.status === 200) {
      Cookies.remove('admin');
      dispatch(
        setAuth({
          token: null,
          userInfo: null,
          isAuthenticated: false,
        }),
      );
      navigate('/');
    }
  };
  // catch data **************************************************

  React.useEffect(() => {
    // if (permissions.find((p) => p.operationId === 'tenantListCoaches') ||
    //   permissions.find((p) => p.operationId === 'tenantListStudents') ||
    //   permissions.find((p) => p.operationId === 'tenantListRoles')) setUserManagmentSetMenu('');
    // if (permissions.find((p) => p.operationId === 'tenantListSkill') ||
    //   permissions.find((p) => p.operationId === 'tenantListSkillRange') ||
    //   permissions.find((p) => p.operationId === 'tenantListSkillRecord')) setPoolRecordsSetMenu('');
    // if (permissions.find((p) => p.operationId === 'tenantListProductCategory') ||
    //   permissions.find((p) => p.operationId === 'tenantListOrder')) setMarketSetMenu('');
  }, []);
  return (
    <>
      <List
        sx={{
          width: '100%',
          maxWidth: 360,
          bgcolor: 'background.paper',
          padding: '0px',
        }}
        component="nav"
        dir="ltr"
        aria-labelledby="nested-list-subheader"
      >
        {/* لیست منوها ************************************************************************************ */}
        <List
          style={{
            padding: '12px 28px',
            textAlign: 'center',
            backgroundColor: '#f5f5f5',
            color: '#5f5f5f',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            marginBottom: '4px',
          }}
        >
          <span>{'خوش آمدید'}</span>
        </List>
        <ListItemButton style={{ display: UsersManagmentSetMenu }} onClick={handleClickUser}>
          {openMenu ? (
            openUser ? <ExpandLessIcon /> : <ExpandMoreIcon />
          ) : (
            ''
          )}
          {openMenu ? <ListItemText primary="مدیریت سازمانی" /> : ''}

          <ListItemIcon style={styleList}>
            <PeopleAltIcon className="ms-auto" />
          </ListItemIcon>
        </ListItemButton>

        {openMenu && (
          <Collapse in={openUser} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {/* کاربران */}
              {/* {permissions.find((p) => p.operationId === 'tenantListCoaches') ? */}
              <Link to="/users" className="panel-link">
                <ListItemButton
                  sx={{ pr: 4 }}
                  className={selectedMenu('/users')}
                >
                  <ListItemText>
                    <div className="sub-menu">کاربران</div>
                  </ListItemText>
                </ListItemButton>
              </Link>
              {/* : null} */}
              {/* دپارتمان ها */}
              {/* {permissions.find((p) => p.operationId === 'tenantListCoaches') ? */}
              <Link to="/departments" className="panel-link">
                <ListItemButton
                  sx={{ pr: 4 }}
                  className={selectedMenu('/departments')}
                >
                  <ListItemText>
                    <div className="sub-menu"> دپارتمان‌ها</div>
                  </ListItemText>
                </ListItemButton>
              </Link>
              {/* : null} */}
              {/* گروه ها */}
              {/* {permissions.find((p) => p.operationId === 'tenantListCoaches') ? */}
              <Link to="/groups" className="panel-link">
                <ListItemButton
                  sx={{ pr: 4 }}
                  className={selectedMenu('/groups')}
                >
                  <ListItemText>
                    <div className="sub-menu">گروه‌بندی افراد</div>
                  </ListItemText>
                </ListItemButton>
              </Link>
              {/* : null} */}
              {/* نقش ها و دسترسی ها */}
              {/* {permissions.find((p) => p.operationId === 'tenantListRoles') ? */}
              <Link to="/roles" className="panel-link">
                <ListItemButton
                  sx={{ pr: 4 }}
                  className={selectedMenu('/roles')}
                >
                  <ListItemText>
                    <div className="sub-menu">نقش ها و دسترسی ها</div>
                  </ListItemText>
                </ListItemButton>
              </Link>
              {/* : null} */}
            </List>
          </Collapse>
        )}
        {/* ************************* Locations ************************** */}
        {/* {permissions.find((p) => p.operationId === 'tenantListCourseLevelCategory') ? */}
        <>
          <ListItemButton onClick={handleClickLocation}>
            {openMenu ? (
              openLocation ? <ExpandLessIcon /> : <ExpandMoreIcon />
            ) : (
              ''
            )}
            {openMenu ? <ListItemText primary="مکان و محل استقرار" /> : ''}

            <ListItemIcon style={styleList}>
              <LocationIcon className="ms-auto" />
            </ListItemIcon>
          </ListItemButton>

          {openMenu && (
            <Collapse in={openLocation} timeout="auto" unmountOnExit>
              {/*  محل استقرار*/}
              <List component="div" disablePadding>
                {/* {permissions.find((p) => p.operationId === 'tenantListCoaches') ? */}
                <Link to="/tenants" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/tenants')}
                  >
                    <ListItemText>
                      <div className="sub-menu">مجموعه</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
                {/* : null} */}
                <Link to="/sites" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/sites')}
                  >
                    <ListItemText>
                      <div className="sub-menu">سایت ها</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
              </List>
            </Collapse>
          )}
        </>
        {/* : null} */}
        {/* ************************* Equipment ************************** */}
        {/* {permissions.find((p) => p.operationId === 'tenantListCourseLevelCategory') ? */}
        <>
          <ListItemButton onClick={handleClickCompany}>
            {openMenu ? (
              openCompany ? <ExpandLessIcon /> : <ExpandMoreIcon />
            ) : (
              ''
            )}
            {openMenu ? <ListItemText primary="مدیریت تجهیزات" /> : ''}

            <ListItemIcon style={styleList}>
              <EquipmentIcon className="ms-auto" />
            </ListItemIcon>
          </ListItemButton>

          {openMenu && (
            <Collapse in={openCompany} timeout="auto" unmountOnExit>
              {/*  تجهیزات*/}
              <List component="div" disablePadding>
                <Link to="/assetCats" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 5 }}
                    className={selectedMenu('/assetCats')}
                  >
                    <ListItemText>
                      <div className="sub-menu">ثبت دسته بندی </div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
                <Link to="/assets" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 5 }}
                    className={selectedMenu('/assets')}
                  >
                    <ListItemText>
                      <div className="sub-menu"> ثبت تجهیز </div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
              </List>
            </Collapse>
          )}
        </>
        {/* : null} */}
        {/* ********************************** TASK ************************************* */}
        {/* {permissions.find((p) => p.operationId === 'tenantListtasks') ? */}
        <>
          <ListItemButton onClick={handleClickPayment}>
            {openMenu ? (
              openPayment ? <ExpandLessIcon /> : <ExpandMoreIcon />
            ) : (
              ''
            )}
            {openMenu ? <ListItemText primary=" الگوی وظایف " /> : ''}

            <ListItemIcon style={styleList}>
              <TaskIcon className="ms-auto" />
            </ListItemIcon>
          </ListItemButton>

          {openMenu && (
            <Collapse in={openPayment} timeout="auto" unmountOnExit>
              {/* ایجاد وظیقه */}
              <List component="div" disablePadding>
                <Link to="/tasks" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/tasks')}>
                    <ListItemText>
                      <div className="sub-menu">الگوی وظیفه</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
                <Link to="/taskGroups" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/taskGroups')}>
                    <ListItemText>
                      <div className="sub-menu">گروه بندی وظایف</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
              </List>
            </Collapse>
          )}
          {/* </> : null} */}
        </>
        {/* ********************************** CODES ************************************* */}
        {/* {permissions.find((p) => p.operationId === 'tenantListtasks') ? */}
        <>
          <ListItemButton onClick={handleClickCode}>
            {openMenu ? (
              openCode ? <ExpandLessIcon /> : <ExpandMoreIcon />
            ) : (
              ''
            )}
            {openMenu ? <ListItemText primary="مدیریت کدها " /> : ''}

            <ListItemIcon style={styleList}>
              <CodeIcon className="ms-auto" />
            </ListItemIcon>
          </ListItemButton>

          {openMenu && (
            <Collapse in={openCode} timeout="auto" unmountOnExit>
              {/* ایجاد وظیقه */}
              <List component="div" disablePadding>
                <Link to="/failureClasses" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/failureClasses')}>
                    <ListItemText>
                      <div className="sub-menu">کلاس اعلام خرابی</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
                <Link to="/causeCodes" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/causeCodes')}>
                    <ListItemText>
                      <div className="sub-menu">کدهای علت خرابی</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
                <Link to="/remedyCodes" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/remedyCodes')}>
                    <ListItemText>
                      <div className="sub-menu">کدهای اقدام اصلاحی</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
              </List>
            </Collapse>
          )}
          {/* </> : null} */}
        </>
        {/* ************************************** classes ********************************************** */}
        {/* {permissions.find((p) => p.operationId === 'tenantListClasses') ? */}
        <>
          <ListItemButton onClick={handleClickClass}>
            {openMenu ? (
              openClass ? <ExpandLessIcon /> : <ExpandMoreIcon />
            ) : (
              ''
            )}
            {openMenu ? <ListItemText primary=" مدیریت درخواست ها" /> : ''}

            <ListItemIcon style={styleList}>
              <WorkOrderIcon className="ms-auto" />
            </ListItemIcon>
          </ListItemButton>

          {openMenu && (
            <Collapse in={openClass} timeout="auto" unmountOnExit>
              {/* تعریف PM ها */}
              <List component="div" disablePadding>
                <Link to="/workOrderAssignments" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/workOrderAssignments')}
                  >
                    <ListItemText>
                      <div className="sub-menu"> صندوق ورودی </div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
                <Link to="/workOrders" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/workOrders')}
                  >
                    <ListItemText>
                      <div className="sub-menu"> ثبت درخواست </div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
              </List>
            </Collapse>
          )}
        </>
        {/* : null} */}
        {/* ************************************** pm ********************************************** */}
        {/* {permissions.find((p) => p.operationId === 'tenantListClasses') ? */}
        <>
          <ListItemButton onClick={handleClickPm}>
            {openMenu ? (
              openPm ? <ExpandLessIcon /> : <ExpandMoreIcon />
            ) : (
              ''
            )}
            {openMenu ? <ListItemText primary=" مدیریت برنامه پیشگیرانه" /> : ''}

            <ListItemIcon style={styleList}>
              <TimeLineIcon className="ms-auto" />
            </ListItemIcon>
          </ListItemButton>

          {openMenu && (
            <Collapse in={openPm} timeout="auto" unmountOnExit>
              {/* تعریف PM ها */}
              <List component="div" disablePadding>
                <Link to="/pmSchedules" className="panel-link">
                  <ListItemButton
                    sx={{ pr: 4 }}
                    className={selectedMenu('/pmSchedules')}
                  >
                    <ListItemText>
                      <div className="sub-menu"> PM ثبت</div>
                    </ListItemText>
                  </ListItemButton>
                </Link>
              </List>
            </Collapse>
          )}
        </>
        {/* : null} */}
      </List>
      <ChangePasswordModal token={token} openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
}

export default TopNav;
