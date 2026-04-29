import axios from 'axios';

const ReportByState = async (token: string, startDate, endDate) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/Report/by-state`,
      {
        params: {
          startDate,
          endDate
        },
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

export default ReportByState;
