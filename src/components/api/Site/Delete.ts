import axios from 'axios';

const DeleteSite = async (token: string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
};
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/Sites/${id}`,
      {
        ...config,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteSite;
