import axios from 'axios';

const DeleteUser = async (token: string, id: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
};
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/Users/SoftDeleteUser/${id}`,
      {
        ...config,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default DeleteUser;
