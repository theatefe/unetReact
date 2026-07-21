import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllCauseCoseApi from '../../api/CauseCode/GetAll';
import GetProblemCodeApi from '../../api/ProblemCode/GetOne';
// TOAST ************************************************
import * as toast from '../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { IconButton } from "@mui/material";
// MUi Icon **************************************************
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateCauseCodeModal from '../../ui/modals/causeCode/CreateCauseCodeModal';
import DeleteCauseCodeModal from '../../ui/modals/causeCode/DeleteCauseCodeModal';
// OTHER *******************************************************
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ****************************************************
const header = ['ردیف', 'کد خرابی', 'علت خرابی', 'تاریخ ثبت '];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'code',
    header: 'کد علت',
    size: 30,
  },
  {
    accessorKey: 'name',
    header: 'علت خرابی',
    size: 150,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 50,
  },
];


const CauseCodeList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { problemCodeId } = useParams();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [problemCode, setProblemCode] = React.useState(null);
  const [selectedUserId, setSelectedUserId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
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
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedUserId(null);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option *********************************************
  const actions = [
    permissions.includes('RemedyCodes.userRemedyCodeList') && {
      title: "کدهای‌ اقدام اصلاحی ",
      icon: <EngineeringRoundedIcon />,
      color: "#4533b1",
      action: (item) => {
        navigate(`/remedyCodes/${item.causeCodeId}`);
      },
    },
    permissions.includes('CauseCodes.userCauseCodeUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#f17500",
      action: (item) => openEditModal(item.causeCodeId),
    },
    permissions.includes('CauseCodes.userCauseCodeDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.causeCodeId),
    },
  ];
  // Get Cause Code List *********************************************
  const getCauseCodeList = async () => {
    const list = await GetAllCauseCoseApi(token, problemCodeId);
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
        name: item.name,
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
  // GET PROBLEM CODE ***********************************
  const getProblemCode = async () => {
    if (problemCodeId) {
      try {
        const problemCode = await GetProblemCodeApi(token, problemCodeId);
        if (problemCode.status === 200) {
          setProblemCode(problemCode.data);
        }
      } catch (error) {
        console.error("Error loading problemCode:", error);
      }
    }
  }
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - CauseCode',
        description: 'CauseCode Manage',
      }),
    );
    getProblemCode();
    getCauseCodeList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      {isLoaded ? (
        <Box
          sx={{
            width: "100%",
            borderRadius: 3,
            border: "1px solid rgba(17,24,68,0.08)",
            backgroundColor: "rgba(255, 255, 255, 0.438)",
            backdropFilter: "blur(0px)",
            boxShadow: "0 10px 25px rgba(17,24,68,0.06)",
            p: 2,
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
              mb: 2,
            }}
          >
            {/* TITLE */}
            <Box>
              <h3
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#111844",
                }}
              >
                مدیریت کدهای علت خرابی
                <span style={{ color: '#007979', marginLeft: '1' }}>{problemCode?.name}</span>
              </h3>
            </Box>

            {/* ACTION */}
            {permissions.includes(
              "CauseCodes.userCauseCodeCreate"
            ) && (
                <Button
                  onClick={() => setModal(true)}
                  variant="contained"
                  endIcon={<AddCircleOutlineIcon />}
                  sx={{
                    backgroundColor: "#36ADA3",
                    borderRadius: 2,
                    textTransform: "none",
                    px: 2,

                    "&:hover": {
                      backgroundColor: "#007979",
                    },
                  }}
                >
                  ثبت کد علت جدید
                </Button>
              )}
          </Box>

          {/* TABLE */}
          <Box sx={{ overflowX: "auto" }}>
            <NewDataGrid
              init={{
                data,
                columns,
                header,
              }}
            />
          </Box>

          {/* MODALS */}
          <CreateCauseCodeModal
            list={getCauseCodeList}
            token={token}
            id={selectedUserId}
            openModal={modal}
            setOpenModal={closeModal}
            problemCodeId={problemCodeId}
          />

          <DeleteCauseCodeModal
            list={getCauseCodeList}
            token={token}
            id={selectedUserId}
            openModal={deleteModal}
            setOpenModal={closeModal}
          />
        </Box>
      ) : (
        <Box
          sx={{
            width: "100%",
            borderRadius: 3,
            border: "1px solid rgba(17,24,68,0.08)",
            backgroundColor: "rgba(255,255,255,0.7)",
            p: 2,
          }}
        >
          {/* HEADER SKELETON */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
              mb: 2,
            }}
          >
            <Skeleton
              animation="wave"
              variant="rounded"
              width="25%"
              height={40}
            />

            <Skeleton
              animation="wave"
              variant="rounded"
              width={140}
              height={40}
            />
          </Box>

          {/* TABLE SKELETON */}
          <Skeleton
            animation="wave"
            variant="rounded"
            width="100%"
            height={650}
          />
        </Box>
      )}
    </Box>
  );
};
export default CauseCodeList;