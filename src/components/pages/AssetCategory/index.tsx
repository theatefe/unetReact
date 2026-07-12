import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllAssetCategoriesApi from '../../api/AssetCategoriy/GetAll';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { IconButton } from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
import IconListCheck from '../../ui/icon/IconSettings';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateLocationModal from '../../ui/modals/assetCategories/CreateAssetCategoriesModal';
import DeleteLocationModal from '../../ui/modals/assetCategories/DeleteAssetCategoriesModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'والد', 'عنوان‌', 'توضیحات', 'نعداد زیرمجموعه', 'تاریخ ثبت'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'parent',
    header: ' والد',
    size: 60,
  },
  {
    accessorKey: 'name',
    header: 'عنوان',
    size: 200,
  },
  // {
  //   accessorKey: 'description',
  //   header: 'توضیحات',
  //   size: 120,
  // },
  {
    accessorKey: 'childCount',
    header: 'تعداد زیرمجموعه',
    size: 30,
  },
  {
    accessorKey: 'date',
    header: 'تاریخ ثبت',
    size: 60,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 200,
  },
];


const AssetCategoriesList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedCatId, setSelectedCatId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [assetCatList, setAssetCatList] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal ***********************************************
  const openDeleteModal = (id: number) => {
    setSelectedCatId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedCatId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedCatId(null);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('AssetCategories.userAssetListByCategoryId') && {
      title: "لیست تجهیزات",
      icon: <IconListCheck />,
      color: "#4533b1",
      action: (item) => {
        navigate(`/assets/${item.categoryId}`);
      },
    },
    permissions.includes('AssetCategories.userAssetCategoryUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.categoryId),
    },
    permissions.includes('AssetCategories.userAssetCategoryDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.categoryId),
    },
  ];
  // Get AssetCat List ********************************
  const getAssetCategoriesList = async () => {
    const list = await GetAllAssetCategoriesApi(token);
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
          <span style={{ backgroundColor: '#CBF1F5' }} className='fs-7 p-2 py-1 rounded-pill shadow-sm d-inline-block w-100'>
            {item.name}
          </span>
        </Tooltip>,
        description: item.description,
        parent: item.parentName || '-',
        childCount: item.childCount,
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
      setAssetCatList(list.data);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - AssetCategories',
        description: 'AssetCategories Manage',
      }),
    );
    getAssetCategoriesList();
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
                مدیریت دسته بندی تجهیزات
              </h3>
            </Box>

            {/* ACTION */}
            {permissions.includes(
              "AssetCategories.userAssetCategoryCreate"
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
                  ثبت دسته‌بندی جدید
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
          <CreateLocationModal
            list={getAssetCategoriesList}
            token={token}
            id={selectedCatId}
            openModal={modal}
            setOpenModal={closeModal}
            locationList={assetCatList}
          />

          <DeleteLocationModal
            list={getAssetCategoriesList}
            token={token}
            id={selectedCatId}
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
              mb: 2,
              gap: 2,
            }}
          >
            <Skeleton
              animation="wave"
              variant="rounded"
              width="20%"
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
export default AssetCategoriesList;