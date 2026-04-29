import axios from 'axios';

const LogoutUser = async (token: string) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/auth/logout`,
      {},
      {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      },
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default LogoutUser;
