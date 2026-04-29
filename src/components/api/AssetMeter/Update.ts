import axios from 'axios';

const UpdateAsset = async (token: string, assetId: string, currentValue: any, meterId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  const body= {
    currentValue,
  }
  try {
    const { data, status } = await axios.put(
      `${process.env.REACT_APP_HOST}api/Assets/${assetId}/meters/${meterId}`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default UpdateAsset;
