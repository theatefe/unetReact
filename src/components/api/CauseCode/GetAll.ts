import axios from 'axios';

const GetAllCauseCode = async (token: string, problemCodeId:string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/CauseCodes/problem-code/${problemCodeId}`,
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

export default GetAllCauseCode;
