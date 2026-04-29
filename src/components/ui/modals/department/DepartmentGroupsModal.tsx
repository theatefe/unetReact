import React from 'react';
// API *************************************************
import AllGroupsApi from '../../../api/Group/GetAll';
import GetDepartmentApi from '../../../api/Department/GetOne';
import AssignGroupApi from '../../../api/Department/AssignGroup';
import UnassignGroupApi from '../../../api/Department/UnassignGroup';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Modal, Box, Typography, Grid, Switch, Divider, IconButton,
} from '@mui/material';
// MUi Icon **************************************************
import CloseIcon from '@mui/icons-material/Close';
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
  borderRadius: '12px',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  outline: 'none',
};

const DepartmentGroupModal = (props) => {
  const { token, id, name, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [allGroups, setAllGroups] = React.useState([]);
  const [departmentGroups, setDepartmentGroups] = React.useState([]);
  // Get Groups *****************************************************
  const GetGroups = async () => {
    if (!id) return
    try {
      const groups = await AllGroupsApi(token);
      if (groups.status === 200) {
        setAllGroups(groups.data)
      } else {
        toast.ErrorNotify(groups.data);
      }
    } catch (error) {
      console.error("Error loading groups:", error);
    }
  }
  // Get Department  ********************************************
  const getDepartment = async () => {
    if (!id) return
    try {
      const result = await GetDepartmentApi(token, id);
      if (result.status === 200) {
        setDepartmentGroups(result.data.groups)
      } else {
        toast.ErrorNotify(result.data);
      }
    } catch (error) {
      console.error("Error loading Groups:", error);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setAllGroups([]);
    setDepartmentGroups([]);
  };
  // handle assign group *****************************************
  const handleAssignGroup = async (status: boolean, group: any) => {
    const groupId = group.id;

    setDepartmentGroups(prev => {
      if (status) {
        if (!prev.some(g => g.groupId === groupId)) {
          return [...prev, { groupId: groupId, name: group.name }];
        }
        return prev;
      } else {
        return prev.filter(g => g.groupId !== groupId);
      }
    });

    const body = { groupIds: [groupId] };

    if (status) {
      const res = await AssignGroupApi(token, id, body);
      if (res.data && res.status === 200) toast.SuccessNotify("گروه تخصیص یافت");
      else toast.ErrorNotify("خطا! مجدد تلاش کنید");
    } else {
      const res = await UnassignGroupApi(token, id, body);
      if (res.data && res.status === 200) toast.WarnNotify("حذف شد");
      else toast.ErrorNotify("خطا! مجدد تلاش کنید");
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getDepartment();
    GetGroups();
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
        <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography id="modal-modal-title" variant="h6" component="h6" sx={{ fontWeight: 500, color: 'text.primary' }}>
            {`تخصیص گروه به دپارتمان ${name}`}
          </Typography>
          <IconButton onClick={handleCancel} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Grid>

        <Divider sx={{ mb: 2 }} />
        {/* لیست گروه ها */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            pr: 1,
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { background: '#f1f1f1', borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb': { background: '#888', borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb:hover': { background: '#555' },
          }}
        >
          {
            (
              allGroups.length > 0 ? (
                allGroups.map((group, index) => (
                  <Grid
                    container
                    alignItems="center"
                    sx={{
                      py: 1.3,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                    key={group.id}
                  >
                    <Grid item xs={1} sx={{ color: 'text.secondary' }}>
                      {index + 1}
                    </Grid>
                    <Grid item xs={9}>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {group.name}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} display="flex" justifyContent="flex-end">
                      <Switch
                        checked={departmentGroups.some(f => f.groupId === group.id)}
                        onChange={(e) => handleAssignGroup(e.target.checked, group)}
                        edge="end"
                      />
                    </Grid>
                  </Grid>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>
                  گروهی یافت نشد.
                </Typography>
              )
            )}
        </Box>
      </Box>
    </Modal>
  );
};
export default DepartmentGroupModal;
