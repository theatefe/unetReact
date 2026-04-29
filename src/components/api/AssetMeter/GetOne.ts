import axios from 'axios';

const GetAssetMeter = async (token: string, assetId: string, meterId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/assets/${assetId}/meters/${meterId}`,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default GetAssetMeter;
