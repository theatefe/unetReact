import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllProblemCodeApi from '../../api/ProblemCode/GetAll';
import GetFailureClassApi from '../../api/FailureClass/GetOne';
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
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateProblemCodeModal from '../../ui/modals/problemCode/CreateProblemCodeModal';
import DeleteProblemCodeModal from '../../ui/modals/problemCode/DeleteProblemCodeModal';
// OTHER *******************************************************
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ****************************************************
const header = ['ردیف', 'کد خرابی', 'علت خرابی'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'name',
    header: 'علت خرابی',
    size: 100,
  },
  {
    accessorKey: 'code',
    header: 'کد خرابی',
    size: 60,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 50,
  },
];


const ProblemCodeList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { classId } = useParams();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedCodeId, setSelectedCodeId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [failureClass, setFailureClass] = React.useState(null);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open delete modal ***********************************************
  const openDeleteModal = (id: string) => {
    setSelectedCodeId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedCodeId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedCodeId(null);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('ProblemCodes.userProblemCodeUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#f17500",
      action: (item) => openEditModal(item.problemCodeId),
    },
    permissions.includes('ProblemCodes.userProblemCodeDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.problemCodeId),
    },
  ];
  // Get Problem Code List *********************************************************
  const getProblemCodeList = async () => {
    const list = await GetAllProblemCodeApi(token, classId);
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
        name: <Tooltip title={'کد خرابی: ' + item.code} arrow>
                  <span style={{ backgroundColor: '#cc210ac7' }} className='text-white fs-7 p-3 py-1 rounded-pill shadow-sm d-inline-block'>
                    {item.name}
                  </span>
                </Tooltip>,
        code: item?.code,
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
  // GET FAILURE CLASS ***********************************
  const getFailureClass = async () => {
    if (classId) {
      try {
        const classes = await GetFailureClassApi(token, classId);
        if (classes.status === 200) {
          setFailureClass(classes.data);
        }
      } catch (error) {
        console.error("Error loading classes:", error);
      }
    }
  }
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار - کدهای اعلام خرابی',
        description: ' مدیریت کدهای اعلام خرابی',
      }),
    );
    getFailureClass();
    getProblemCodeList();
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
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت کدهای اعلام خرابی :: کلاس {failureClass?.name}</h3></div>
                <div className="col-6 text-left">
                  {
                    permissions.includes('ProblemCodes.userProblemCodeCreate') &&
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
                      ثبت کد جدید
                    </Button>
                    // : null
                  }

                </div>
                <CreateProblemCodeModal
                  list={getProblemCodeList}
                  token={token}
                  id={selectedCodeId}
                  openModal={modal}
                  setOpenModal={closeModal}
                  classId={classId}
                />
                <DeleteProblemCodeModal
                  list={getProblemCodeList}
                  token={token}
                  id={selectedCodeId}
                  openModal={deleteModal}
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
export default ProblemCodeList;