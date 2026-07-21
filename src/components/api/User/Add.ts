import axios from 'axios';

const AddUser = async (token: string, body: any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/Users/Create`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default AddUser;
