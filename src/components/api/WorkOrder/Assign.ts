import axios from 'axios';

const AssignWorkorderToUser = async (token: string, id: string, body: any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/WorkOrders/${id}/assign`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default AssignWorkorderToUser;
