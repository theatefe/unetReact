import React from 'react';

// API *************************************************
import AllAssetCategoriesApi from '../../../api/AssetCategoriy/GetAll';
import GetTaskGroupApi from '../../../api/TaskGroup/GetOne';
import AssignAssetCategoryApi from '../../../api/TaskGroup/AssignAssetCategory';
import UnassignAssetCategoryApi from '../../../api/TaskGroup/UnassignAssetCategory';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Modal, Box, Typography, Grid, Switch, Divider, IconButton,
} from '@mui/material';
// MUi Icon **************************************************
import AddRoleGroupIcon from '@mui/icons-material/AccessAlarmRounded';
// modal header *********************************************
import ModalHeader from "./../../../modalLayout/ModalHeader";
// redux seters ************************************************

// STYLE MODAL
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 550,
  maxHeight: '93vh',
  bgcolor: 'background.paper',
  borderRadius: '15px',
  boxShadow: 24,
  px: 1,
  pt: 0,
  display: 'flex',
  flexDirection: 'column',
  outline: 'none',
};

const AssignAssetCatToTaskGroupModal = (props) => {
  const { token, id, name, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [assetCats, setAssetCats] = React.useState([]);
  const [groupCats, setGroupCats] = React.useState([]);
  // Get asset Categories ****************************************
  const getAssetCategories = async () => {
    if (!id) return
    try {
      const assetCats = await AllAssetCategoriesApi(token);
      if (assetCats.status === 200) {
        setAssetCats(assetCats.data);
      } else {
        toast.ErrorNotify(assetCats.data);
      }
    } catch (error) {
      console.error("Error loading assetCats:", error);
    }
  }
  // Get Group Categories ***************************************
  const getGroupCategories = async () => {
    if (!id) return
    try {
      const taskGroup = await GetTaskGroupApi(token, id);
      if (taskGroup.status === 200) {
        setGroupCats(taskGroup.data.assetCategoryIds)
      } else {
        toast.ErrorNotify(taskGroup.data);
      }
    } catch (error) {
      console.error("Error loading Group Categories:", error);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setAssetCats([]);
    setGroupCats([]);
  };
  // handle change status *****************************************
  const handleStatusChange = async (status: boolean, catId: string) => {
    const catObj = assetCats.find(r => r.categoryId === catId);
    if (!catObj) {
      console.warn("cat object not found!");
      return;
    }

    setGroupCats(prev => {
      if (status) {
        if (!prev.some(g => g.id === catId)) {
          return [...prev, catId];
        }
        return prev;
      } else {
        return prev.filter(g => g !== catId);
      }
    });

    // Call your API to change the status
    if (status) {
      const body = [catId]
      const response = await AssignAssetCategoryApi(token, id, body);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.SuccessNotify('دسته‌بندی‌ تجهیزات با موفقیت به گروه اضافه شد')
      } else {
        toast.ErrorNotify(response?.data);
      }

    }
    else {
      const response = await UnassignAssetCategoryApi(token, id, catId);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.WarnNotify('دسته‌بندی‌ تجهیزات از گروه حذف شد')
      } else {
        toast.ErrorNotify(response?.data);
      }
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAssetCategories();
    getGroupCategories();
  }, [id]);
  // RETURN **************************************************
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        {/* هدر Modal */}
        <ModalHeader
          title={`افزودن دسته‌بندی‌تجهیزات به گروه`}
          subtitle={"دسته‌بندی مناسب را به گروه‌انتخاب شده‌اضافه کنید"}
          icon={<AddRoleGroupIcon />}
          onClose={handleCancel}
        />

        <Divider sx={{ mb: 1 }} />

        {/* لیست دسته بندی ها */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            p: 3,
            pt: 0,
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { background: '#f1f1f1', borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb': { background: '#888', borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb:hover': { background: '#555' },
          }}
        >
          {
            (
              assetCats.length > 0 ? (
                assetCats.map((cat, index) => (
                  <Grid
                    container
                    alignItems="center"
                    sx={{
                      py: 1.3,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                    key={cat.categoryId}
                  >
                    <Grid item xs={1} sx={{ color: 'text.secondary' }}>
                      {index + 1}
                    </Grid>
                    <Grid item xs={9}>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {cat.name}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} display="flex" justifyContent="flex-end">
                      <Switch
                        checked={!!groupCats.find(f => f === cat.categoryId)}
                        onChange={(e) => handleStatusChange(e.target.checked, cat.categoryId)}
                        edge="end"
                      />
                    </Grid>
                  </Grid>
                ))
              ) : (
                <Box
                  sx={{
                    height: 250,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography color="text.secondary">
                    در حال دریافت اطلاعات...
                  </Typography>
                </Box>
              )
            )}
        </Box>
      </Box>
    </Modal >
  )
};
export default AssignAssetCatToTaskGroupModal;
