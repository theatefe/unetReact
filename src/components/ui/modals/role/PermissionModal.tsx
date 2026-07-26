import React from 'react';

// API *************************************************
import AllPermissionApi from '../../../api/Permission/GetAll';
import AllRolePermissionApi from '../../../api/RolePermission/GetAll';
import AddPermissionApi from '../../../api/RolePermission/Add';
import DeletePermissionApi from '../../../api/Permission/Delete';
import GetRoleApi from '../../../api/Role/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Switch from '@mui/material/Switch';
// MUi Icon **************************************************
import PermissionIcon from '@mui/icons-material/SecurityRounded';
// modal header *********************************************
import ModalHeader from "./../../../modalLayout/ModalHeader";
import { Divider } from '@mui/material';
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

const PermissionModal = (props) => {
  const { token, id, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [role, setRole] = React.useState(null);
  const [allRoutes, setAllRoutes] = React.useState([]);
  const [roleRoutes, setRoleRoutes] = React.useState([]);
  // Get Role *****************************************************
  const getRole = async () => {
    if (!id) return
    try {
      const role = await GetRoleApi(token, id);
      if (role.status === 200) {
        setRole(role.data);
      } else {
        toast.ErrorNotify(role.data);
      }
    } catch (error) {
      console.error("Error loading Role:", error);
    }
  }
  // Get Permission *********************************************
  const getPermissions = async () => {
    try {
      const permissions = await AllPermissionApi(token);
      if (permissions.status === 200) {
        const groupedRoutes = permissions.data.reduce((acc, route) => {
          const category = route.code.split('.')[0];
          if (!acc[category]) acc[category] = [];
          acc[category].push(route);
          return acc;
        }, {});
        setAllRoutes(groupedRoutes)
      } else {
        toast.ErrorNotify(permissions.data);
      }
    } catch (error) {
      console.error("Error loading Role:", error);
    }
  }
  // Get Role Routes ********************************************
  const getRoleRoutes = async () => {
    if (!id) return
    try {
      const roleRoutes = await AllRolePermissionApi(token, id);
      if (roleRoutes.status === 200) {
        setRoleRoutes(roleRoutes.data)
      } else {
        toast.ErrorNotify(roleRoutes.data);
      }
    } catch (error) {
      console.error("Error loading Role Rotes:", error);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setRole(null);
  };
  // handle change status *****************************************
  const handleStatusChange = async (status: boolean, permissionId: string) => {
    // Call your API to change the status
    if (status) {
      const body = {
        "roleId": id,
        "permissionId": permissionId,
      }
      const response = await AddPermissionApi(token, body);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.SuccessNotify('دسترسی به نقش اضافه شد')
        getRoleRoutes();
      } else {
        toast.ErrorNotify(response?.data?.response);
      }
    }
    else {
      const response = await DeletePermissionApi(token, id, permissionId);
      if (response && response.status === 200) {
        getRoleRoutes();
        // Update the state with the new status
        toast.WarnNotify(response?.data?.message);
      } else {
        toast.ErrorNotify(response?.data);
      }
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getRole();
    getPermissions();
    getRoleRoutes();
  }, [id]);
  // RETURN **************************************************
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        {role ? (
          <>
            {/* Header */}
            <ModalHeader
              title={`دسترسی‌های نقش ${role?.name}`}
              subtitle="دسترسی‌های مرتبط با نقش را انتخاب کنید."
              icon={<PermissionIcon />}
              onClose={handleCancel}
            />

            <Divider sx={{ mb: 1 }} />

            {/* لیست دسته‌بندی‌ها */}
            <Box
              sx={{
                overflowY: "auto",
                maxHeight: "60vh",
                px: 3,
                py: 0.5,
                "&::-webkit-scrollbar": {
                  width: 6,
                },
                "&::-webkit-scrollbar-track": {
                  background: "#f1f1f1",
                  borderRadius: 10,
                },
                "&::-webkit-scrollbar-thumb": {
                  background: "#B8B5F8",
                  borderRadius: 10,
                },
              }}
            >
              {Object.entries(allRoutes).map(([category, routes]) => (
                <Box key={category} >
                  {/* عنوان دسته */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      py: 1.3,
                      borderRadius: 3,
                      bgcolor: "#EEF2FF",
                      color: "#4338CA",
                      fontWeight: 700,
                      fontSize: 15,
                      boxShadow: "0 2px 8px rgba(79,70,229,.12)",
                    }}
                  >
                    {category}
                  </Box>

                  {/* لیست دسترسی‌ها */}
                  {routes.map((route, index) => (
                    <Grid
                      container
                      alignItems="center"
                      key={route.id}
                      sx={{
                        py: 1.3,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        "&:last-child": {
                          borderBottom: "none",
                        },
                      }}
                    >
                      <Grid item xs={1}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {index + 1}
                        </Typography>
                      </Grid>

                      <Grid item xs={9}>
                        <Typography
                          variant="body1"
                          sx={{ fontWeight: 500 }}
                        >
                          {route.description}
                        </Typography>
                      </Grid>

                      <Grid
                        item
                        xs={2}
                        display="flex"
                        justifyContent="flex-end"
                      >
                        <Switch
                          checked={!!roleRoutes.find(
                            (e) => e.id === route.id
                          )}
                          onChange={(e) =>
                            handleStatusChange(
                              e.target.checked,
                              route.id
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                  ))}
                </Box>
              ))}
            </Box>

            <Divider sx={{ mt: 2 }} />
          </>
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
        )}
      </Box>
    </Modal>
  );
};
export default PermissionModal;
