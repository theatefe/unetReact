import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import RoleListApi from '../../api/Role/GetAll';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { IconButton } from "@mui/material";
// MUi Icon **************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import LockPersonIcon from '@mui/icons-material/LockPerson';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import RoleModal from '../../ui/modals/role/RoleModal';
import PermissionModal from '../../ui/modals/role/PermissionModal';
import DeleteRoleModal from '../../ui/modals/role/DeleteRoleModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// TOAST *******************************************************
import * as toast from '../../ui/Toast';
// COLUMNS FOR GRID *********************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'عنوان نقش', 'توضیحات', 'تاریخ ثبت'];
// Generate fake data (e.g., 100 people)
let columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 40,
  },
  {
    accessorKey: 'name',
    header: 'عنوان نقش',
    size: 120,
  },
  {
    accessorKey: 'description',
    header: 'توضیحات',
    size: 200,
  },
  {
    accessorKey: 'date',
    header: 'تاریخ ثبت',
    size: 120,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 120,
  },
];


const RoleList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const token = auth.token;
  const permissions = auth?.permissions?.global;
  // STATE *********************************************************
  const [selectedRoleId, setSelectedRoleId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [permissionModal, setPermissionModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open delete modal ***********************************************
  const openDeleteModal = (id: string) => {
    setSelectedRoleId(id);
    setDeleteModal(true);
  };
  // open edit modal **********************************************
  const openEditModal = (id: number) => {
    setSelectedRoleId(id);
    setModal(true);
  };
  // open edit permission modal ************************************
  const openEditPermissionModal = (id: number) => {
    setSelectedRoleId(id);
    setPermissionModal(true);
  };
  // close modal **************************************************
  const closeModal = () => {
    setSelectedRoleId(null);
    setModal(false);
  };
  // close permission modal **************************************
  const closePermissionModal = () => {
    setSelectedRoleId(null);
    setPermissionModal(false);
  };
  // close delete modal **************************************
  const closeDeleteModal = () => {
    setSelectedRoleId(null);
    setDeleteModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('RolePermissions.userRolePermissionAssign') && {
      title: "مدیریت دسترسی ها",
      icon: <LockPersonIcon />,
      color: "#4533b1",
      action: (item) => openEditPermissionModal(item.id),
    },
    permissions.includes('Roles.userRoleUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.id),
    },
    permissions.includes('Roles.userRoleDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.id),
    },
  ];
  // Get Role List *************************************************
  const getRoleList = async () => {
    const list = await RoleListApi(token);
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
        name: <Tooltip title={item.description} arrow>
          <span style={{ backgroundColor: '#15418de6' }} className='text-white fs-7 p-2 py-1 rounded-pill shadow-sm d-inline-block w-100'>
            {item.name}
          </span>
        </Tooltip>,
        description: item?.description || '-',
        date: <Tooltip title={jalaliDateWithTime(item.createdAt)} arrow>
          <span>
            {jalaliDate(item.createdAt) || '-'}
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
        title: 'مدار - نقش ها و دسترسی ها',
        description: ' مدیریت نقش ها و دسترسی ها',
      }),
    );
    getRoleList();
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
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت نقش ها و دسترسی ها</h3></div>
                <div className="col-6 text-left">
                  {permissions.includes('Roles.userRoleCreate') &&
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
                    نقش جدید
                  </Button>
                  }
                </div>
                <RoleModal
                  token={token}
                  id={selectedRoleId}
                  openModal={modal}
                  list={getRoleList}
                  setOpenModal={closeModal}
                />
                <PermissionModal
                  token={token}
                  id={selectedRoleId}
                  openModal={permissionModal}
                  setOpenModal={closePermissionModal}
                />
                <DeleteRoleModal
                  token={token}
                  id={selectedRoleId}
                  openModal={deleteModal}
                  list={getRoleList}
                  setOpenModal={closeDeleteModal}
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
export default RoleList;