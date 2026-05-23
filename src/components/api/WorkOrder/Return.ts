import axios from 'axios';

const ReturnWorkorder = async (token:string, id: string, body:any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/WorkOrders/${id}/return-to-department-admin`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default ReturnWorkorder;
