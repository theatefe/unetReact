import axios from 'axios';

const GetAllWorkOrderTasks = async (token: string, workOrderId:string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/WorkOrderTasks/workorder/${workOrderId}`,
      {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      }
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default GetAllWorkOrderTasks;
