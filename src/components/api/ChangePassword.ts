import axios from 'axios';

const ChangePasswordApi = async (token: string,id:string, body:any) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/Users/ChangePassword/${id}/change-password`,
      body,
      {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      }
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default ChangePasswordApi;
