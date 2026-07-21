import axios from 'axios';

const DeleteRemedyCode = async (token: string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/RemedyCodes/${id}`,
      {
        ...config,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteRemedyCode;
