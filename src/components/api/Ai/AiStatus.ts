import axios from 'axios';

const GetWorkOrderAiStatus = async (token: string, workorderId: string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/ai/workorders/${workorderId}/ai-status`,
      {
        headers: {
          Authorization: 'Bearer ' + token,
          'Accept-Language': 'fa',
        },
      }
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default GetWorkOrderAiStatus;
