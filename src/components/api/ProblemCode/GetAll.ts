import axios from 'axios';

const GetAllProblemCodes = async (token: string, failureClassId: string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/ProblemCodes/by-failure-class/${failureClassId}`,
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

export default GetAllProblemCodes;
