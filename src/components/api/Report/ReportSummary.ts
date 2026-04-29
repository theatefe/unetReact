import axios from 'axios';

const ReportSummary = async (token: string, startDate, endDate) => {

  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/Report/summary`, {
      params: {
        startDate,
        endDate
        },
        headers: {
          Authorization: 'Bearer ' + token,
        },
    });
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default ReportSummary;
