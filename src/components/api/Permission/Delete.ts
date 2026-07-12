import axios from 'axios';

const DeleteRolePermission = async (token: string, roleId:any, permissionId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/RolePermissions/RevokePermission/${roleId}/${permissionId}`,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteRolePermission;
