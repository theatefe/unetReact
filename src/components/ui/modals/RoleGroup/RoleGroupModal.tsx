import React from 'react';

// API *************************************************
import AllRollsApi from '../../../api/Role/GetAll';
import GetAllGroupRolesApi from '../../../api/GroupRole/GetAll';
import AddRoleGroupApi from '../../../api/GroupRole/Add';
import DeleteRoleGroupApi from '../../../api/GroupRole/Delete';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Modal, Box, Typography, Grid, Switch, Divider,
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
  width: 530,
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

const RoleGroupModal = (props) => {
  const { token, id, name, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [roles, setRoles] = React.useState([]);
  const [rolesGroup, setRolesGroup] = React.useState([]);
  // Get Roles *****************************************************
  const getRoles = async () => {
    if (!id) return
    try {
      const roles = await AllRollsApi(token);
      if (roles.status === 200) {
        setRoles(roles.data);
      } else {
        toast.ErrorNotify(roles.data);
      }
    } catch (error) {
      console.error("Error loading roles:", error);
    }
  }
  // Get Role Groups **********************************************
  const getRoleGroups = async () => {
    if (!id) return
    try {
      const roleGroup = await GetAllGroupRolesApi(token, id);
      if (roleGroup.status === 200) {
        setRolesGroup(roleGroup.data)
      } else {
        toast.ErrorNotify(roleGroup.data);
      }
    } catch (error) {
      console.error("Error loading Role Group:", error);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setRoles([]);
    setRolesGroup([]);
  };
  // handle change status *****************************************
  const handleStatusChange = async (status: boolean, roleId: string) => {
    const roleObj = roles.find(r => r.id === roleId);
    if (!roleObj) {
      console.warn("Role object not found!");
      return;
    }
    setRolesGroup(prev => {
      if (status) {
        if (!prev.some(g => g.id === roleId)) {
          return [...prev, roleObj];
        }
        return prev;
      } else {
        return prev.filter(g => g.id !== roleId);
      }
    });
    // Call your API to change the status
    if (status) {
      const body = {
        "groupId": id,
        "roleId": roleId,
      }
      const response = await AddRoleGroupApi(token, body);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.SuccessNotify('نقش با موفقیت به گروه اضافه شد')
      } else {
        toast.ErrorNotify('خطا! مجدد تلاش کنید');
      }
    }
    else {
      const response = await DeleteRoleGroupApi(token, id, roleId);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.WarnNotify(response?.data?.message)
      } else {
        toast.ErrorNotify(response?.data);
      }
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getRoles();
    getRoleGroups();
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
          title={"تخصیص نقش به گروه "}
          subtitle={"نقش مناسب را به گروه انتخاب شده اضافه کنید"}
          icon={<AddRoleGroupIcon />}
          onClose={handleCancel}
        />

        <Divider sx={{ mb: 1 }} />

        {/* لیست نقش ها */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            px: 3,
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { background: '#f1f1f1', borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb': { background: '#888', borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb:hover': { background: '#555' },
          }}
        >
          {
            (
              roles.length > 0 ? (
                roles.map((role, index) => (
                  <Grid
                    container
                    alignItems="center"
                    sx={{
                      py: 1.3,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                    key={role.id}
                  >
                    <Grid item xs={1} sx={{ color: 'text.secondary' }}>
                      {index + 1}
                    </Grid>
                    <Grid item xs={9}>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {role.name}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} display="flex" justifyContent="flex-end">
                      <Switch
                        checked={!!rolesGroup.find(f => f.name === role.name)}
                        onChange={(e) => handleStatusChange(e.target.checked, role.id)}
                        edge="end"
                      />
                    </Grid>
                  </Grid>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>
                  نقشی یافت نشد.
                </Typography>
              )
            )}
        </Box>
      </Box>
    </Modal >
  )
};
export default RoleGroupModal;
