import { Box, Typography } from "@mui/material";
import { useStore } from "../zustand/useStore";

export const ChatBox = () => {
  const { messages } = useStore();

  return (
    <Box
      sx={{
        flexGrow: 1,
        background: "#f9f9f9",
        borderRadius: "16px",
        p: 2,
        mb: 2,
        overflowY: "auto",
        boxShadow: "inset 0 0 8px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
      }}
    >
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          scrollbarWidth: "thin",
          scrollbarColor: "#ccc transparent",
        }}
      >
        {messages.map((msg, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              width: "100%",
            }}
          >
            <Typography
              sx={{
                color: "#000",
                background: msg.role === "user" ? "#d1e7ff" : "#eaeaea",
                borderRadius: "10px",
                borderBottomLeftRadius: msg.role === "user" ? "10px" : "0px",
                borderBottomRightRadius: msg.role === "user" ? "0px" : "10px",
                p: 1.5,
                maxWidth: "30rem",
                wordWrap: "break-word",
              }}
            >
              {msg.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
