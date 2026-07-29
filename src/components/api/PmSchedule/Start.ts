import axios from 'axios';

const StratPmSchedulesApi = async (token:string,id:string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.put(
      `${process.env.REACT_APP_HOST}api/PmSchedules/${id}/start`,
      {},
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default StratPmSchedulesApi;
