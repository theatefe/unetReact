import axios from 'axios';

const UpdateStatusWorkOrderTask = async (token:string,taskId:string, body:any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.patch(
      `${process.env.REACT_APP_HOST}api/WorkOrderTasks/${taskId}`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default UpdateStatusWorkOrderTask;
