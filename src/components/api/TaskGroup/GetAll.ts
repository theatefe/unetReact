import axios from 'axios';

const GetAllTaskGroups = async (token: string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/TaskTemplateGroups`,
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

export default GetAllTaskGroups;
