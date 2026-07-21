import axios from 'axios';

const DeleteGroupRole = async (token: string, groupId: string, roleId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/GroupRoles/${groupId}/${roleId}`,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteGroupRole;
