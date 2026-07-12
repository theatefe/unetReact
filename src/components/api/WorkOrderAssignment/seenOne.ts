import axios from 'axios';

const WorkOrderAssignmentSeen = async (token: string, assignmentId: string) => {
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
  try {
    const { data, status } = await axios.put(
      `${process.env.REACT_APP_HOST}api/WorkOrderAssignments/${assignmentId}/seen`,
      {},
      config,
    );
    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default WorkOrderAssignmentSeen;
