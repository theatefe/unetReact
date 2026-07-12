import axios from 'axios';

const GetRecommendTasksAi = async (token: string, Workorderid: string) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/ai/workorders/${Workorderid}/recommend-tasks`,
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

export default GetRecommendTasksAi;
