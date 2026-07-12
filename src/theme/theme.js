import { createTheme } from '@mui/material/styles';

export const getTheme = (lang) =>
  createTheme({
    direction: lang === 'fa' ? 'rtl' : 'ltr',
    backgroundColor: '#F8FAFC',
    typography: {
      fontFamily: lang === 'fa' ? 'IRANSans' : 'Roboto',
    },
  });
