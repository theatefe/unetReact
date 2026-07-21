import React from 'react';
// MUI **************************************************
import {
  Modal,
  Box,
} from "@mui/material";
// Components ************************************************
import ModalHeader from "./ModalHeader";
import ModalBody from "./ModalBody";
import ModalFooter from "./ModalFooter";


interface ModalLayoutProps {
  open: boolean;

  title: string;

  subtitle?: string;

  icon?: React.ReactNode;

  children: React.ReactNode;

  loading?: boolean;

  submitText?: string;

  formId?: string;

  cancelText?: string;

  onClose: () => void;
}

const ModalLayout = ({
  open,
  title,
  subtitle,
  icon,
  children,
  loading,
  submitText,
  cancelText,
  formId,
  onClose,
}: ModalLayoutProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: {
            xs: "95%",
            sm: 700,
            md: 850,
          },
          maxHeight: "90vh",
          bgcolor: "#fff",
          borderRadius: 4,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 60px rgba(0,0,0,.18)",
        }}
      >
        <ModalHeader
          title={title}
          subtitle={subtitle}
          icon={icon}
          onClose={onClose}
        />

        <ModalBody>
          {children}
        </ModalBody>

        {submitText && submitText !== null ? (
          <ModalFooter
            loading={loading}
            submitText={submitText}
            cancelText={cancelText}
            formId={formId}
            onCancel={onClose}
          />
        ) : (<></>)}
      </Box>
    </Modal>
  );
};

export default ModalLayout;
