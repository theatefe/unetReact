import axios from 'axios';

const GetAllWorkOrderByAssetId = async (token: string, assetId: string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/WorkOrders/asset/${assetId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Accept-Language': 'fa',
        },
      }
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default GetAllWorkOrderByAssetId;
