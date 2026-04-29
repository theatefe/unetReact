import axios from 'axios';

const GetAllUserGroups = async (token: string, groupId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/UserGroups/GetGroupUsers/group/${groupId}`,
      config,
    );
    return { data, status };
  } catch (error) {
    return { data: (error as any).request, status: (error as any).request.status };
  }
};

export default GetAllUserGroups;
