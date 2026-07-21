import axios from 'axios';

const GetAllRemedyCode = async (token: string, causeCodeId:string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/RemedyCodes/cause-code/${causeCodeId}`,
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

export default GetAllRemedyCode;
