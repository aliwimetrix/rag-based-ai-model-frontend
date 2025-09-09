import { Button } from "@mui/material";
import { DescriptionOutlined } from "@mui/icons-material";
import { useStore } from "../zustand/useStore";
import * as XLSX from "xlsx";
import toast from "react-hot-toast";
import { postRequest } from "../helpers/api.helpers";

export const CustomImportButton = () => {
  const { setFileName, setImportedData, setEmbeddings } = useStore();
  return (
    <>
      <input
        accept=".xlsx, .xls"
        id="excel-upload"
        type="file"
        hidden
        onChange={(e) => {
          if (!e.target.files) return;
          setFileName(e.target.files[0].name);
          toast.success("File Selected Successfuly", {
            style: { color: "black", fontFamily: "sans-serif" },
          });

          const reader = new FileReader();
          reader.onload = async (event) => {
            const data = event.target?.result;
            if (!data) return;
            const workbook = XLSX.read(data, { type: "array" });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet) as Record<string, string | number>[];
            const response: number[][] = await postRequest('embeddings', { data: jsonData });
            setEmbeddings(response)
            setImportedData(jsonData)
          };
          reader.readAsArrayBuffer(e.target.files[0]);
        }}
      />
      <label htmlFor="excel-upload">
        <Button
          component="span"
          variant="outlined"
          size="medium"
          startIcon={<DescriptionOutlined />}
          sx={{
            borderRadius: "3px",
            py: 0.8,
            fontSize: "1rem",
            color: "#1976d2",
            border: "1px solid #1976d2",
          }}
        >
          SELECT FILE
        </Button>
      </label>
    </>
  );
};
