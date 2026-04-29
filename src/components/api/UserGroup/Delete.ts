import axios from 'axios';

const RemoveUserFromroup = async (token: string, userId: string, groupId:string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/UserGroups/RemoveUserFromGroup/${userId}/${groupId}`,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default RemoveUserFromroup;
