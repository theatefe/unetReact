import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllTaskGroupsApi from '../../api/TaskGroup/GetAll';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { IconButton } from "@mui/material";
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
// MUi Icon ***************************************************
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
import IconTaskList from '../../ui/icon/IconListCheck';
import IconAssignAssetCategory from '../../ui/icon/IconLink';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateTaskGroupModal from '../../ui/modals/taskGroup/createTaskGroupModal';
import DeleteTaskGroupModal from '../../ui/modals/taskGroup/DeleteTaskGroupModal';
import AssignAssetCatToTaskGroupModal from '../../ui/modals/taskGroup/AssignAssetCatToTaskGroupModal';
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'عنوان', 'توضیحات', 'تاریخ ثبت'];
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
    size: 60,
  },
  {
    accessorKey: 'description',
    header: 'توضیحات',
    size: 120,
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


const TaskGroupList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedTaskGroupId, setSelectedTaskGroupId] = React.useState(null);
  const [selectedTaskGroupName, setSelectedTaskGroupName] = React.useState(null);
  const [isLoaded, setIsloaded] = React.useState(false);
  const [data, setData] = React.useState([]);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [assignAssetCatModal, setAssignAssetCatModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal ***********************************************
  const openDeleteModal = (item: any) => {
    setSelectedTaskGroupId(item.id);
    setSelectedTaskGroupName(item.name);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (item: any) => {
    setSelectedTaskGroupId(item.id);
    setSelectedTaskGroupName(item.name);
    setModal(true);
  };
  // open Assign Cat modal ************************************************
  const openAssignAssetCatModal = (item: any) => {
    setSelectedTaskGroupId(item.id);
    setSelectedTaskGroupName(item.name);
    setAssignAssetCatModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedTaskGroupId(null);
    setDeleteModal(false);
    setModal(false);
    setAssignAssetCatModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('TaskTemplate.userTaskTemplateListByGroupId') && {
      title: "لیست وظایف",
      icon: <IconTaskList />,
      color: "#0096fa",
      action: (item) => {
        navigate(`/tasks/${item.id}`);
      },
    },
    permissions.includes('TaskTemplateGroup.userTaskTemplateGroupAssignCategory') && {
      title: "تخصیص‌دسته‌بندی تجهیزات",
      icon: <IconAssignAssetCategory />,
      color: "#4533b1",
      action: (item) => openAssignAssetCatModal(item),
    },
    permissions.includes('TaskTemplateGroup.userTaskTemplateGroupUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item),
    },
    permissions.includes('TaskTemplateGroup.userTaskTemplateGroupDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item),
    },
  ];
  // Get Task Group List **************************************************
  const getTaskGroupList = async () => {
    const list = await GetAllTaskGroupsApi(token);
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
  // USE EFFECT ***********************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار - مدیریت گروه بندی وظایف',
        description: ' مدیریت گروه بندی وظایف',
      }),
    );
    getTaskGroupList();
  }, []);
  // RETURN ****************************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className="flex flex-col h-full">
        <div className="flex-grow flex items-center justify-center mt-3">
          {isLoaded ? <div className="w-full  bg-white shadow rounded border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <div className="p-4">
              {/* Header Section */}
              <div className="row mb-4">
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت گروه‌بندی وظایف</h3></div>
                <div className="col-6 text-left">
                  {permissions.includes('TaskTemplateGroup.userTaskTemplateGroupCreate') &&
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
                    ثبت گروه جدید
                  </Button>
                }
                </div>
                <CreateTaskGroupModal
                  list={getTaskGroupList}
                  token={token}
                  id={selectedTaskGroupId}
                  openModal={modal}
                  setOpenModal={closeModal}
                />
                <DeleteTaskGroupModal
                  list={getTaskGroupList}
                  token={token}
                  id={selectedTaskGroupId}
                  openModal={deleteModal}
                  setOpenModal={closeModal}
                />
                <AssignAssetCatToTaskGroupModal
                  token={token}
                  id={selectedTaskGroupId}
                  name={selectedTaskGroupName}
                  openModal={assignAssetCatModal}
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
export default TaskGroupList;