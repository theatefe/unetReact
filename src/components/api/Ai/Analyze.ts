import axios from 'axios';

const GetWorkOrderAnalyzeAi = async (token: string, workorderId: string) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/ai/workorders/${workorderId}/analyze`,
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

export default GetWorkOrderAnalyzeAi;
