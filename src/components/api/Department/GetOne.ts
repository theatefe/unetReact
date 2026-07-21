import axios from 'axios';

const GetDepartment = async (token: string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/Departments/${id}`,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default GetDepartment;
