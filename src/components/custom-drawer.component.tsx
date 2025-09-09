import { Box, Button, Divider, Drawer, Typography } from "@mui/material";
import { CustomReadOnlyButton } from "./custom-readonly-button.component";
import { DeleteOutline, RefreshOutlined } from "@mui/icons-material";
import { socket } from "../main";
import { useEffect, useState } from "react";
import { deleteRequest, getRequest } from "../helpers/api.helpers";
import toast from "react-hot-toast";

export const CustomDrawer = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [status, setStatus] = useState<string>("");
  const [details, setDetails] = useState<Record<string, unknown>>();

  const getDetails = async () => {
    const response: Record<string, unknown> = await getRequest("get-details");
    setDetails(response);
    toast.success("Data Refreshed", {
      style: { color: "black", fontFamily: "sans-serif" },
    });
  };

  socket.on("db_status", (status) => {
    setStatus(status.Status);
  });

  const data = [
    { heading: "Database Status", value: status },
    { heading: "Imported Files Count", value: details?.filesCount },
    { heading: "Supported File Types", value: ".xlsx" },
    { heading: "Imported File Names", value: details?.filesName },
    { heading: "Last Updated", value: details?.refreshedAt },
  ];

  useEffect(() => {
    getDetails();
  }, []);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 370,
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
      <Button
        variant="outlined"
        startIcon={<RefreshOutlined />}
        sx={{ mb: 1 }}
        onClick={getDetails}
      >
        Refresh Data
      </Button>
      <Button
        variant="outlined"
        startIcon={<DeleteOutline />}
        sx={{ mb: 2.5 }}
        onClick={async () => {
          await deleteRequest("delete");
          toast.success("Database Cleared Successfully", {
            style: { color: "black", fontFamily: "sans-serif" },
          });
          getDetails()
        }}
      >
        Clear Database
      </Button>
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
