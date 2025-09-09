import { DescriptionOutlined, FolderZipOutlined } from "@mui/icons-material";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { CustomImportButton } from "./components/custom-import-button.component";
import { useStore } from "./zustand/useStore";
import { CustomModal } from "./components/custom-modal.component";
import { ChatBox } from "./components/chat-box.component";
import { CustomHeadingLayout } from "./components/custom-heading-layout.component";
import { CustomTextField } from "./components/custom-textfield.component";
import { useState } from "react";
import { CustomDrawer } from "./components/custom-drawer.component";

const App = () => {
  const [open, setOpen] = useState<boolean>(false);
  const { fileName } = useStore();

  return (
    <Stack
      sx={{
        height: "100vh",
        background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          height: "100%",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.6fr",
          borderRadius: "20px",
          m: 3,
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0,0,0,0.08)",
          color: "#333",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            p: 3,
            height: "100%",
            minHeight: 0,
          }}
        >
          <CustomHeadingLayout heading="ChatBot" />
          <ChatBox />
          <Box
            sx={{
              mt: "auto",
              display: "flex",
              gap: 1,
              alignItems: "center",
              background: "#f5f5f5",
              borderRadius: "12px",
              p: 1,
            }}
          >
            <CustomTextField />
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            p: 3,
            background: "#f7faff",
            borderLeft: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <CustomHeadingLayout heading="RAG" />
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              borderRadius: "20px",
              background: "#fff",
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            }}
          >
            <Box
              sx={{
                flex: "0.25",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Button
                variant="outlined"
                size="large"
                startIcon={<FolderZipOutlined />}
                onClick={() => {
                  setOpen(true);
                }}
              >
                View RAG Details
              </Button>
            </Box>
            <Box
              sx={{ flex: 1, display: "flex", alignItems: "start", mt: 2.75 }}
            >
              <Box
                sx={{
                  width: "100%",
                  border: "2px dashed #1976d2",
                  padding: !fileName ? "6rem 1rem" : "6rem 5rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  borderRadius: "10px",
                }}
              >
                <Typography sx={{ color: "#1976d2", fontSize: "1.15rem" }}>
                  {!fileName
                    ? "Select Or Drop A File Here To Continue"
                    : "Selected File"}
                </Typography>
                {!fileName ? (
                  <CustomImportButton />
                ) : (
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#1976d2",
                      display: "flex",
                      gap: 0.5,
                      fontSize: "1.1rem",
                    }}
                  >
                    <DescriptionOutlined /> {fileName}
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
      <CustomDrawer open={open} onClose={() => setOpen(false)} />
      {fileName && <CustomModal />}
    </Stack>
  );
};

export default App;
