import axios from 'axios';

const TestNotification = async () => {
  const config = {
    headers: {
    },
  };
  try {
    const result = await axios.get(
      `${process.env.REACT_APP_HOST}api/Commons/test-notification`,
      config,
    );
    return result;
  } catch (error) {
    return false;
  }
};

export default TestNotification;
