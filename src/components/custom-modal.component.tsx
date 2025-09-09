import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import { Close } from "@mui/icons-material";
import { Button, CircularProgress } from "@mui/material";
import { CustomTable } from "./custom-table.component";
import { useStore } from "../zustand/useStore";
import { postRequest } from "../helpers/api.helpers";
import toast from "react-hot-toast";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  width: 900,
  height: "80vh",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "5px",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

const button_labels = ["Submit", "Close"];

export const CustomModal = () => {
  const { fileName, importedData, embeddings } = useStore();

  const [open, setOpen] = React.useState(true);
  const [rows, setRows] = React.useState<typeof importedData>([]);
  const [columns, setColumns] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [buttonLoading, setButtonLoading] = React.useState(false);
  const handleClose = () => setOpen(false);

  React.useEffect(() => {
    setTimeout(() => {
      setRows(importedData);
      const singleRow = importedData[0];
      const columnsKeys = Object.keys(singleRow);
      setColumns(columnsKeys);
      setLoading(false);
    }, 1500);
  }, [importedData]);

  return (
    <Modal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      open={open}
      onClose={handleClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box sx={style}>
          <Box
            sx={{
              borderBottom: "0.5px solid #1976d2",
              background: "#F7FAFF",
              padding: "20px 15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography
              id="transition-modal-title"
              variant="h4"
              component="h2"
              sx={{
                background: "#F7FAFF",
                color: "#1976d2",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              View Import Data{" "}
              <span style={{ fontSize: "1.35rem", fontWeight: 200 }}>
                ({fileName})
              </span>
            </Typography>
            <Button
              sx={{
                width: 35,
                height: 35,
                bgcolor: "#4791db",
                borderRadius: "50%",
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={handleClose}
            >
              <Close sx={{ color: "#fff", fontSize: "1.75rem" }} />
            </Button>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              overflowY: "auto",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            {loading ? (
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CircularProgress />
              </Box>
            ) : (
              <CustomTable columns={columns} rows={rows} />
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              p: 1.5,
            }}
          >
            {button_labels.map((item, index) => (
              <Button
                disabled={buttonLoading}
                key={index}
                variant="outlined"
                size="large"
                sx={{ minWidth: 150 }}
                onClick={
                  item === "Close"
                    ? handleClose
                    : async () => {
                        setButtonLoading(true);
                        const res: { message: string } = await postRequest(
                          "store-embeddings",
                          {
                            data: embeddings,
                            fileName,
                            importedData,
                          }
                        );
                        setButtonLoading(false);
                        toast.success(res.message, {
                          style: { color: "black", fontFamily: "sans-serif" },
                        });
                        handleClose();
                      }
                }
              >
                {item === "Submit" ? (
                  buttonLoading ? (
                    <CircularProgress size={25} color="inherit" />
                  ) : (
                    "Submit"
                  )
                ) : (
                  "Close"
                )}
              </Button>
            ))}
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
