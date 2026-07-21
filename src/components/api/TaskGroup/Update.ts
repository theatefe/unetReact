import axios from 'axios';

const UpdateTaskGroup = async (token:string,id:string, body:any) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
  };
  try {
    const { data, status } = await axios.put(
      `${process.env.REACT_APP_HOST}api/TaskTemplateGroups/${id}`,
      body,
      config,
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default UpdateTaskGroup;
