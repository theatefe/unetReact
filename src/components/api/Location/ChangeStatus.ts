import axios from 'axios';

const ChangeStatusLocation = async (token:string, id: string, isActive: boolean) => {
  const body = {
    "isActive": isActive,
  };
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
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

export default ChangeStatusLocation;
