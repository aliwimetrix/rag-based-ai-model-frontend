import { MailOutlineOutlined, Search } from "@mui/icons-material";
import { InputAdornment, TextField } from "@mui/material";
import { useState } from "react";
import { postRequest } from "../helpers/api.helpers";
import { useStore } from "../zustand/useStore";

export const CustomTextField = () => {
  const { setMessages } = useStore()
  const [prompt, setPrompt] = useState<string>('')
  
  return (
    <TextField
      fullWidth
      placeholder="type your message here..."
      variant="outlined"
      size="small"
      value={prompt}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start" sx={{ pr: 0.5 }}>
              <MailOutlineOutlined sx={{ color: "#1976d2" }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end" sx={{ pr: 0.5, cursor: "pointer" }}>
              <Search sx={{ color: "#1976d2" }} />
            </InputAdornment>
          ),
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "6px",
          background: "#fff",
          "& fieldset": {
            borderColor: "#1976d2",
          },
          "&:hover fieldset": { borderColor: "#1976d2" },
          "&.Mui-focused fieldset": {
            borderColor: "#1976d2",
            borderWidth: "1.5px",
          },
        },
        input: { color: "#333" },
        "& .MuiInputBase-input::placeholder": {
          color: "#888",
          opacity: 0.8,
        },
      }}
      onChange={(e) => {
        setPrompt(e.target.value)
      }}
      onKeyPress={async (e) => {
        if (e.key === 'Enter'){
          setMessages({ role: 'user', text: prompt })
          setPrompt('')
          const res: { response: string } = await postRequest('search-embeddings', { data: prompt })
          setMessages({ role: 'assistant', text: res.response })
        }
      }}
    />
  );
};
