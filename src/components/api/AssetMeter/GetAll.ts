import axios from 'axios';

const GetAllAssetMeters = async (token: string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/AssetMeter`,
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

export default GetAllAssetMeters;
