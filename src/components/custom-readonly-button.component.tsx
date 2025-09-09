import { Box, Button, Typography } from "@mui/material";

type TCustomReadOnlyButtonProps = {
  heading: string;
  value: string;
};

export const CustomReadOnlyButton = ({
  heading,
  value,
}: TCustomReadOnlyButtonProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        mb: 1
      }}
    >
      <Button
        disableRipple
        fullWidth
        sx={{
          justifyContent: "space-between",
          textTransform: "none",
          fontWeight: 500,
          color: "#333",
          background: "#f7faff",
          border: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        <Typography color="text.secondary">{heading}</Typography>
        <Typography sx={{ color: "#1976d2" }}>{value}</Typography>
      </Button>
    </Box>
  );
};
