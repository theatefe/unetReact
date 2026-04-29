import axios from 'axios';

const UpdateAssetCategories = async (token:string,id:string, body:any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.put(
      `${process.env.REACT_APP_HOST}api/AssetCategories/${id}`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default UpdateAssetCategories;
