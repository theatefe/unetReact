import React from 'react';

// MUI **************************************************
import { Box, Stack } from "@mui/material";


interface ModalBodyProps {
  children: React.ReactNode;
}

const ModalBody = ({ children }: ModalBodyProps) => {
  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        bgcolor: "#fafbff",
        p: 3,

        "&::-webkit-scrollbar": {
          width: 8,
        },

        "&::-webkit-scrollbar-thumb": {
          background: "#cfd4f6",
          borderRadius: 20,
        },
      }}
    >
      {children}
    </Box>
  );
};

export default ModalBody;
