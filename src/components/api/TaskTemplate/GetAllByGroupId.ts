import axios from 'axios';

const GetAllTaskTemplatesByGroupId = async (token: string, groupId:string) => {
  try {
    const { data, status } = await axios.get(
      `${process.env.REACT_APP_HOST}api/TaskTemplates/group/${groupId}`,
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

export default GetAllTaskTemplatesByGroupId;
