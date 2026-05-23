import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllGroupApi from '../../api/Group/GetAll';
// TOAST ************************************************
import * as toast from '../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { IconButton } from "@mui/material";
// MUi Icon **************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
import IconUsersGroup from '../../ui/icon/IconUserPlus';
import IconRoleGroup from '../../ui/icon/IconLink';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateGroupModal from '../../ui/modals/group/CreateGroupModal';
import DeleteGroupModal from '../../ui/modals/group/DeleteGroupModal';
import UserGroupModal from '../../ui/modals/userGroup/UserGroupsModal';
import RoleGroupModal from '../../ui/modals/RoleGroup/RoleGroupModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ****************************************************
const header = ['ردیف', 'عنوان', 'توضیحات', 'تاریخ ثبت '];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'name',
    header: 'عنوان گروه',
    size: 50,
  },
  {
    accessorKey: 'description',
    header: 'توضیحات',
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


const GroupList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedGroupId, setSelectedGroupId] = React.useState(null);
  const [selectedTitle, setSelectedTitle] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [editModal, setEditModal] = React.useState(false);
  const [rolesModal, setRolesModal] = React.useState(false);
  const [usersModal, setUsersModal] = React.useState(false);
  const [deleteGroupModal, setDeleteGroupModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open delete modal ***********************************************
  const openDeleteModal = (id: number) => {
    setSelectedGroupId(id);
    setDeleteGroupModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedGroupId(id);
    setEditModal(true);
  };
  // user group modal ***********************************************
  const userGroupModal = (id: number, name: string) => {
    setSelectedGroupId(id);
    setSelectedTitle(name);
    setUsersModal(true);
  }
  // role group modal **********************************************
  const roleGroupModal = (id: number, name: string) => {
    setSelectedGroupId(id);
    setSelectedTitle(name);
    setRolesModal(true);
  }
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedGroupId(null);
    setDeleteGroupModal(false);
    setEditModal(false);
    setUsersModal(false);
    setRolesModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('UserGroup.userUserGroupAssign') && {
      title: "افزودن کاربر ",
      icon: <IconUsersGroup />,
      color: "#0096fa",
      action: (item) => userGroupModal(item.id, item.name),
    },
    permissions.includes('GroupRole.userGroupRoleAssign') && {
      title: "تخصیص نقش",
      icon: <IconRoleGroup />,
      color: "#4533b1",
      action: (item) => roleGroupModal(item.id, item.name),
    },
    permissions.includes('Groups.userGroupUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.id),
    },
    permissions.includes('Groups.userGroupDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.id),
    },
  ];
  // Get Group List ********************************
  const getGroupList = async () => {
    const list = await GetAllGroupApi(token);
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
            {jalaliDate(item.createdAt) || "-"}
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
        title: 'مدار - گروه ها',
        description: ' مدیریت گروه ها',
      }),
    );
    getGroupList();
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
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت گروه‌ها</h3></div>
                <div className="col-6 text-left">
                  {
                    permissions.includes('Groups.userGroupCreate') &&
                    <Button
                      onClick={() => {
                        setEditModal(true);
                      }}
                      sx={{ m: 1, mb: 0, backgroundColor: '#2a5298' }}
                      color="info"
                      variant="contained"
                      disableElevation
                      endIcon={<AddCircleOutlineIcon />}
                    >
                      ثبت گروه جدید
                    </Button>
                  }

                </div>
                <CreateGroupModal
                  list={getGroupList}
                  token={token}
                  id={selectedGroupId}
                  openModal={editModal}
                  setOpenModal={closeModal}
                />
                <DeleteGroupModal
                  list={getGroupList}
                  token={token}
                  id={selectedGroupId}
                  openModal={deleteGroupModal}
                  setOpenModal={closeModal}
                />
                <UserGroupModal
                  token={token}
                  id={selectedGroupId}
                  name={selectedTitle}
                  openModal={usersModal}
                  setOpenModal={closeModal}
                />
                <RoleGroupModal
                  token={token}
                  id={selectedGroupId}
                  name={selectedTitle}
                  openModal={rolesModal}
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
export default GroupList;