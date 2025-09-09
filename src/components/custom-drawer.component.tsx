import { Box, Button, Divider, Drawer, Typography } from "@mui/material";
import { CustomReadOnlyButton } from "./custom-readonly-button.component";
import { DeleteOutline, RefreshOutlined } from "@mui/icons-material";

export const CustomDrawer = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const data = [
    { heading: "Database Status", value: "Connected" },
    { heading: "Total Files Imported", value: "2" },
    { heading: "File Types", value: ".xlsx" },
    { heading: "File Names", value: "random_users" },
    { heading: "Last Updated At", value: "Just Now" },
  ];
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 300,
          background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
          borderLeft: "1px solid rgba(0,0,0,0.08)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          p: 3,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
        <Button variant="outlined" startIcon={ <RefreshOutlined /> } sx={{ mb: 1 }}>Refresh Data</Button>
        <Button variant="outlined" startIcon={ <DeleteOutline /> } sx={{ mb: 2.5 }}>Clear Database</Button>
      <Box>
        {data.map((item, index) => (
          <CustomReadOnlyButton
            key={index}
            heading={item.heading}
            value={item.value}
          />
        ))}
      </Box>
      <Box sx={{ mt: "auto" }}>
        <Divider sx={{ mb: 1 }} />
        <Typography textAlign="center" color="#1976d2">
          Developed By: Ali Muhammad
        </Typography>
      </Box>
    </Drawer>
  );
};
