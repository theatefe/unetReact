import React from 'react';

// API *************************************************
import AllUserApi from '../../../api/User/GetAll';
import GetAllUserGroups from '../../../api/UserGroup/GetAll';
import AddUserGroupApi from '../../../api/UserGroup/Add';
import RemoveUserFromGroupApi from '../../../api/UserGroup/Delete';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Modal, Box, Typography,  Grid, Switch,
  Divider, IconButton, TextField, InputAdornment
} from '@mui/material';
// MUi Icon **************************************************
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
// modal header *********************************************
import ModalHeader from "./../../modals/userGroup/UserGroupsModal";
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

const UserGroupModal = (props) => {
  const { token, id, name, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [allUsers, setAllUsers] = React.useState([]);
  const [userGroups, setUserGroups] = React.useState([]);
  const [searchTerm, setSearchTerm] = React.useState('');
  // Get Users *****************************************************
  const getUsers = async () => {
    if (!id) return
    try {
      const users = await AllUserApi(token);
      if (users.status === 200) {
        setAllUsers(users.data)
      } else {
        toast.ErrorNotify(users.data);
      }
    } catch (error) {
      console.error("Error loading users:", error);
    }
  }
  // Get User Group  ********************************************
  const getUsergroups = async () => {
    if (!id) return
    try {
      const userGroups = await GetAllUserGroups(token, id);
      if (userGroups.status === 200) {
        setUserGroups(userGroups.data)
      } else {
        toast.ErrorNotify(userGroups.data);
      }
    } catch (error) {
      console.error("Error loading User Groups:", error);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setAllUsers([]);
    setUserGroups([]);
    setSearchTerm('');
  };
  // handle change status *****************************************
  const handleStatusChange = async (status: boolean, userId: string) => {
    setUserGroups(prev => {
      if (status) {
        if (!prev.some(g => g.userId === userId)) {
          return [...prev, { userId }];
        }
        return prev;
      } else {
        return prev.filter(g => g.userId !== userId);
      }
    })
    // Call your API to change the status
    if (status) {
      const body = {
        "userId": userId,
        "groupId": id,
        "assignedBy": "admin",
      }
      const response = await AddUserGroupApi(token, body);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.SuccessNotify('کاربر به گروه اضافه ضد')
      } else {
        toast.ErrorNotify('خطا! مجدد تلاش کنید');
      }

    }
    else {
      const response = await RemoveUserFromGroupApi(token, userId, id);
      if (response.data && response.status === 200) {
        // Update the state with the new status
        toast.WarnNotify('کاربر از گروه حذف شد')
      } else {
        toast.ErrorNotify('خطا! مجدد تلاش کنید');
      }
    }
  };
  // filtered users by search box *********************************
  const filteredUsers = React.useMemo(() => {
    if (!allUsers) return [];
    if (!searchTerm) return allUsers;
    return allUsers.filter(user =>
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allUsers, searchTerm]);
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getUsers();
    getUsergroups();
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
            {`افزودن کاربر به گروه ${name}`}
          </Typography>
          <IconButton onClick={handleCancel} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Grid>

        <Divider sx={{ mb: 2 }} />

        {/* نوار جستجو */}
        <TextField
          fullWidth
          variant="outlined"
          placeholder="جستجوی کاربران..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            endAdornment: searchTerm && (
              <InputAdornment position="end">
                <IconButton onClick={() => setSearchTerm('')} edge="end" size="small">
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 3 }}
        />
        <Divider sx={{ mb: 1 }} />
        {/* لیست کاربران */}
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
              filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <Grid
                    container
                    alignItems="center"
                    sx={{
                      py: 1.3,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                    key={user.userId}
                  >
                    <Grid item xs={1} sx={{ color: 'text.secondary' }}>
                      {index + 1}
                    </Grid>
                    <Grid item xs={9}>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {user?.name + ' ' + user?.family}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} display="flex" justifyContent="flex-end">
                      <Switch
                        checked={!!userGroups.find(f => f.userId === user.userId)}
                        onChange={(e) => handleStatusChange(e.target.checked, user.userId)}
                        edge="end"
                      />
                    </Grid>
                  </Grid>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>
                  کاربری یافت نشد.
                </Typography>
              )
            )}
        </Box>

        <Divider sx={{ mt: 3, mb: 3 }} />
      </Box>
    </Modal>
  )
};
export default UserGroupModal;
