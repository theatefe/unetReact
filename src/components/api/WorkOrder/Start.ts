import axios from 'axios';

const ChangeStatusToStart = async (token:string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/WorkOrders/${id}/start`,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default ChangeStatusToStart;
