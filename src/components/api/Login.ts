import axios from 'axios';

const Login = async (
  username: string,
  password: string,
) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.REACT_APP_HOST}api/auth/login`,
      {
        username,
        password,
      },
    );

    return { data, status };
  } catch (error) {
    return (error as any).response;
  }
};

export default Login;
