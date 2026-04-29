import axios from 'axios';

const GetAuthRefresh = async ( accessToken:string, refreshToken:string ) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/auth/refresh`,
      {
          accessToken,
          refreshToken
      }
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default GetAuthRefresh;
