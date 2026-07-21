import React from "react";
// MUI **************************************************
import { Box, Stack, Typography, Button } from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
// ICON **************************************************
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";

interface ModalFooterProps {
  loading?: boolean;
  submitText?: string;
  cancelText?: string;
  formId?: string;
  onCancel: () => void;
}
const baseButtonSx = {
  height: 46,
  borderRadius: 3,
  textTransform: "none",
  fontWeight: 700,
};
// STYLE
const styles = {
  wrapper: {
    position: "relative",
    overflow: "hidden",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 24,
      right: 24,
      height: 1,
    },
  },

  hint: {
    px: 3,
    py: 1,
    bgcolor: "#FAFBFF",
  },

  icon: {
    color: "#9CA3AF",
    fontSize: 18,
  },

  hintText: {
    fontSize: 13,
    color: "text.secondary",
  },

  required: {
    color: "#EF4444",
    fontWeight: 800,
  },

  actions: {
    px: 3,
    py: 1.5,
  },

  cancelButton: {
    ...baseButtonSx,
    minWidth: 125,
    borderColor: "#D5DBEA",
    color: "#4B5563",
    bgcolor: "#fff",

    "&:hover": {
      bgcolor: "#F8FAFC",
      borderColor: "#BFC7DD",
    },
  },

  submitButton: {
    ...baseButtonSx,
    minWidth: 170,
    fontSize: 14,
    fontWeight: 800,
    background: "linear-gradient(135deg,#4F46E5 0%,#6366F1 100%)",
    boxShadow: "0 10px 24px rgba(79,70,229,.22)",
    transition: "0.25s",

    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 14px 30px rgba(79,70,229,.28)",
      background: "linear-gradient(135deg,#4338CA 0%,#4F46E5 100%)",
    },
  },
};
const ModalFooter = ({
  loading = false,
  submitText = "ثبت اطلاعات",
  cancelText = "انصراف",
  formId,
  onCancel,
}: ModalFooterProps) => {
  return (
    <Box sx={styles.wrapper}>
      <Box
        sx={{
          height: 1.3,
          background:
            "linear-gradient(90deg,transparent,#8d82f0c8,transparent)",
        }}
      />

      {/* Actions */}
      <Stack sx={styles.actions}
        direction="row"
        justifyContent="flex-end"
        spacing={1}
      >
        <LoadingButton
          loading={loading}
          loadingPosition="start"
          type="submit"
          form={formId}
          variant="contained"
          startIcon={<TaskAltRoundedIcon />}
          sx={styles.submitButton}
        >
          {submitText}
        </LoadingButton>
        <Button
          variant="outlined"
          startIcon={<CloseRoundedIcon />}
          onClick={onCancel}
          sx={styles.cancelButton}
        >
          {cancelText}
        </Button>
      </Stack>
    </Box>
  );
};

export default ModalFooter;