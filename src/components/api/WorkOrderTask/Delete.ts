import axios from 'axios';

const DeleteWorkOrder = async (token: string, taskId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
};
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/WorkOrderTasks/${taskId}`,
      {
        ...config,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteWorkOrder;
