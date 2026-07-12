import axios from 'axios';

const GetAllRolePermission = async (token: string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/RolePermissions/GetPermissions/${id}`,
      config,
    );
    return { data, status };
  } catch (error) {
    return { data: (error as any).request, status: (error as any).request.status };
  }
};

export default GetAllRolePermission;
