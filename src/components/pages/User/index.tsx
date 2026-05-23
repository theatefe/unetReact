import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllUserApi from '../../api/User/GetAll';
import UpdateUserStatusApi from '../../api/User/ChangeStatus';
// TOAST ************************************************
import * as toast from '../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Switch from '@mui/material/Switch';
import Skeleton from '@mui/material/Skeleton';
import { IconButton } from "@mui/material";
// MUi Icon **************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
import IconChangePassword from '../../ui/icon/IconLockDots';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateUserModal from '../../ui/modals/user/CreateUserModal';
import DeleteUserModal from '../../ui/modals/user/DeleteUserModal';
import ChangePasswordUserModal from '../../ui/modals/user/ChangePasswordUserModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ****************************************************
const header = ['ردیف', 'نام و نام خانوادگی', 'شماره پرسنلی', 'وضعیت', 'تاریخ ثبت '];
// Generate fake data (e.g., 100 people)
let columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'fullName',
    header: 'نام و نام خانوادگی',
    size: 60,
  },
  {
    accessorKey: 'userName',
    header: 'شماره پرسنلی',
    size: 60,
  },
  {
    accessorKey: 'mobile',
    header: 'تلفن همراه',
    size: 60,
  },
  {
    accessorKey: 'isActive',
    header: 'وضعیت',
    size: 60,
  },
  {
    accessorKey: 'date',
    header: 'تاریخ ثبت',
    size: 60,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 50,
  },
];


const UserList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  if (!permissions.includes('Users.userUserChangeStatus')) {
    columns = columns.filter(i => i.accessorKey !== 'isActive')
  }
  const token = auth.token;
  // STATE *********************************************************
  const [selectedUserId, setSelectedUserId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [detailModal, setDetailModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open delete modal ***********************************************
  const openDeleteModal = (id: string) => {
    setSelectedUserId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedUserId(id);
    setModal(true);
  };
  // open info modal ************************************************
  const openInfoModal = (id: number) => {
    setSelectedUserId(id);
    setDetailModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedUserId(null);
    setDeleteModal(false);
    setDetailModal(false);
    setModal(false);
  };
  // handle change active *******************************************
  const handleStatusChange = async (id: string, isActive: boolean) => {
    // Call your API to change the status
    const response = await UpdateUserStatusApi(token, id, !isActive);
    if (response.data && response.status === 200) {
      toast.SuccessNotify('وضعیت کاربر بروزرسانی شد')
    } else {
      toast.ErrorNotify(response.data.error);
    }
  };
  // BUtton list Option *********************************************
  const actions = [
    permissions.includes('Users.userUserChangePassword') && {
      title: "تغییر رمز عبور ",
      icon: <IconChangePassword />,
      color: "#4533b1",
      action: (item) => openInfoModal(item.userId),
    },
    permissions.includes('Users.userUserUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.userId),
    },
    permissions.includes('Users.userUserDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.userId),
    },
  ];
  // Get User List *********************************************************
  const getUserList = async () => {
    const list = await GetAllUserApi(token);
    if (list.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');
      return;
    }
    if (list.status === 200) {
      const arr = list.data.map((item, index: number) => ({
        id: index + 1,
        fullName: item?.name + ' ' + item?.family,
        userName: item?.userName,
        mobile: item?.mobile || '-',
        isActive: (
          <Switch
            defaultChecked={item.isActive}
            onChange={() => handleStatusChange(item.userId, item.isActive)}
            inputProps={{ 'aria-label': 'controlled' }}
          />
        ),
        date: <Tooltip title={jalaliDateWithTime(item.createdAt)} arrow>
          <span>
            {jalaliDate(item.createdAt)}
          </span>
        </Tooltip>,
        option: (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              width: "100%",
            }}
          >
            {actions.map((act, index) => (
              <Tooltip key={index} title={act.title} arrow>
                <IconButton
                  size="small"
                  onClick={() => act.action(item)}
                  sx={{
                    width: 29,
                    height: 29,
                    borderRadius: 2.5,
                    color: act.color,
                    border: `1px solid ${act.color}33`,
                    bgcolor: `${act.color}11`,
                    transition: "0.2s",
                    "&:hover": {
                      bgcolor: act.color,
                      color: "#fff",
                      transform: "translateY(-2px)",
                      boxShadow: `0 6px 16px ${act.color}55`,
                    },
                  }}
                >
                  {act.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Box>
        ),
      }));
      setData(arr);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار - کاربران',
        description: ' مدیریت کاربران',
      }),
    );
    getUserList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className="flex flex-col h-full">
        <div className="flex-grow flex items-center justify-center mt-3">
          {isLoaded ? <div className="w-full  bg-white shadow rounded border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <div className="p-4">
              {/* Header Section */}
              <div className="row mb-4">
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت کاربران</h3></div>
                <div className="col-6 text-left">
                  { permissions.includes('Users.userUserCreate') &&
                    <Button
                      onClick={() => {
                        setModal(true);
                      }}
                      sx={{ m: 1, mb: 0, backgroundColor: '#2a5298' }}
                      color="info"
                      variant="contained"
                      disableElevation
                      endIcon={<AddCircleOutlineIcon />}
                    >
                      ثبت نام کاربر جدید
                    </Button>
                  }

                </div>
                <CreateUserModal
                  list={getUserList}
                  token={token}
                  id={selectedUserId}
                  openModal={modal}
                  setOpenModal={closeModal}
                />
                <DeleteUserModal
                  list={getUserList}
                  token={token}
                  id={selectedUserId}
                  openModal={deleteModal}
                  setOpenModal={closeModal}
                />
                <ChangePasswordUserModal
                  list={getUserList}
                  token={token}
                  id={selectedUserId}
                  openModal={detailModal}
                  setOpenModal={closeModal}
                />
              </div>

              {/* Table Section */}
              <div className="overflow-x-auto">
                <NewDataGrid init={
                  { data, columns, header }
                } />
              </div>
            </div>
          </div> :
            <div className="w-full  bg-white shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
              <div className="p-4">
                {/* Header Section */}
                <div className="row mb-4">
                  <div className="col-11 text-right">
                    <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">
                      <Skeleton
                        sx={{ marginTop: '0px' }}
                        animation="wave"
                        variant="rounded"
                        width={'15%'}
                        height={40}
                      />
                    </h2></div>
                  <div className="col-1 text-left float-left">
                    <Skeleton
                      sx={{ marginTop: '0px', }}
                      animation="wave"
                      variant="rounded"
                      width={'100%'}
                      height={40}
                    />
                  </div>
                </div>
                {/* Table Section */}
                <div className="overflow-x-auto">
                  <Skeleton
                    sx={{ marginTop: '0px' }}
                    animation="wave"
                    variant="rounded"
                    width={'100%'}
                    height={650}
                  />
                </div>
              </div>
            </div>}

        </div>
      </div>
    </Box>
  );
};
export default UserList;