import axios from 'axios';

const AddMediaFile = async (token: string, formData: any) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/Media`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      }
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default AddMediaFile;
