import axios from 'axios';

const SetNewPasswordApi = async (token: string, id:string, body:any) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/Users/SetPassword/${id}/set-password`,
      body,
      {
        headers: {
          Authorization: 'Bearer ' + token,
          'Accept-Language': 'fa',
        },
      }
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default SetNewPasswordApi;
