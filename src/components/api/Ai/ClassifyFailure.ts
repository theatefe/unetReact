import axios from 'axios';

const GetAllProblemCodesBYClassify = async (token: string, workOrderId: string) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/ai/workorders/${workOrderId}/classify-failure`,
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

export default GetAllProblemCodesBYClassify;
