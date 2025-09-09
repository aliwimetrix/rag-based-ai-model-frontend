import { Box, Typography } from "@mui/material";
import { useStore } from "../zustand/useStore";

export const ChatBox = () => {
  const { messages } = useStore();
  return (
    <Box
      sx={{
        height: "100%",
        background: "#f9f9f9",
        borderRadius: "16px",
        p: 2,
        mb: 2,
        overflowY: "auto",
        boxShadow: "inset 0 0 8px rgba(0,0,0,0.05)",
      }}
    >
      {messages.map((msg, index) => (
        <Box
          sx={{
            display: "flex",
            alignItems: msg.role === 'user' ? "flex-start" : "flex-end",
            flexDirection: "column",
            mb: 1.5,
          }}
        >
          <Typography
            key={index}
            sx={{
              color: "#000",
              background: msg.role === 'user' ? '#d1e7ff' : "#eaeaea",
              borderRadius: "10px",
              borderBottomLeftRadius: "0px",
              p: 1.5,
              maxWidth: "30rem"
            }}
          >
            {msg.text}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};
