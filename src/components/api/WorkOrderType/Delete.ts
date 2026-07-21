import axios from 'axios';

const DeleteWorkOrderType = async (token: string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
};
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/workOrderTypes/${id}`,
      {
        ...config,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteWorkOrderType;
