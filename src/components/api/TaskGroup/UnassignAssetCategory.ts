import axios from 'axios';

const UnassignAssetCategoryFromTaskGroup = async (token: string, groupId: string, categoryId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
      'Accept-Language': 'fa',
    },
};
  try {
    const { data, status } = await axios.delete(
      `${process.env.REACT_APP_HOST}api/TaskTemplateGroups/${groupId}/asset-categories/${categoryId}`,
      {
        ...config,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default UnassignAssetCategoryFromTaskGroup;
