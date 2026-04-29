import axios from 'axios';

const GetAllAssetsByCategoryId = async (token: string, CategoryId: string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/AssetCategories/by-category/${CategoryId }`,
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

export default GetAllAssetsByCategoryId;
