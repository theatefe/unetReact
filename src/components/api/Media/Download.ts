import axios from 'axios';

const DowloadFile = async (token: string, id: any) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/Media/${id}/download`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        responseType: "blob",
      }
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};


export default DowloadFile;
