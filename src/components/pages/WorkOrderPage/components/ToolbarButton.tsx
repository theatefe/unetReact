import React from "react";
import LoadingButton from "@mui/lab/LoadingButton";

interface ToolbarButtonProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  color?: string;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

const ToolbarButton = ({
  icon,
  children,
  color = "#4C52B2",
  loading = false,
  disabled = false,
  onClick,
}: ToolbarButtonProps) => {
  return (
    <LoadingButton
      loading={loading}
      disabled={disabled}
      onClick={onClick}
      startIcon={icon}
      variant="outlined"
      sx={{
        height: 44,
        minWidth: 145,
        px: 1,
        borderRadius: 3,
        textTransform: "none",
        fontWeight: 600,
        fontSize: 14,
        bgcolor: "#fff",
        color: color,
        borderColor: color,
        boxShadow: `0 8px 8px ${color}10`,
        transition: "all .25s ease",
        "&:hover": {
          bgcolor: color,
          color: '#fff',
          borderColor:'#fff',
          filter: "brightness(.96)",
          transform: "translateY(-1px)",
          boxShadow: `0 14px 28px ${color}36`,
        },

        "&:active": {
          transform: "translateY(0)",
        },

        "&.Mui-disabled": {
          bgcolor: "#ECEEF5",
          color: "#A0A6B8",
          boxShadow: "none",
        },

        "& .MuiLoadingButton-loadingIndicator": {
          color: "#fff",
        },

        "& .MuiButton-startIcon": {
          ml: 0.5,
        },
      }}
    >
      {children}
    </LoadingButton>
  );
};

export default ToolbarButton;