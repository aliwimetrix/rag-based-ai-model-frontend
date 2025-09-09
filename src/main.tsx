import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "react-hot-toast";
import { io } from "socket.io-client";

export const socket = io(import.meta.env.VITE_BACKEND_API_PATH);

createRoot(document.getElementById("root")!).render(
  <>
    <Toaster />
    <App />
  </>
);
