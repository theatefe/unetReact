import axios from 'axios';

const UnassignGrouptoDepartment = async (token: string, id: string, body: any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/Departments/${id}/Unassign-groups`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default UnassignGrouptoDepartment;
