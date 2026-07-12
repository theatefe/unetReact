import axios from 'axios';

const GetAllPermission = async (token: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/Permissions`,
      config,
    );
    return { data, status };
  } catch (error) {
    return { data: (error as any).request, status: (error as any).request.status };
  }
};

export default GetAllPermission;
