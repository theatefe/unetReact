import axios from 'axios';

const ChangeStatusUser = async (token: string, id: string, isActive: boolean) => {
  const body = {
    "isActive": isActive,
  };
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.patch(
      `${process.env.REACT_APP_HOST}api/Users/UpdateUserStatus/${id}/status`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default ChangeStatusUser;
