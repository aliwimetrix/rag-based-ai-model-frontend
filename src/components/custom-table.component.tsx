import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

type TCustomTableProps<T> = {
  columns: readonly (keyof T)[];
  rows: T[];
};

export const CustomTable = <T extends Record<string, string | number>>({
  columns,
  rows,
}: TCustomTableProps<T>) => {
  return (
    <TableContainer
      component={Paper}
      sx={{ borderRadius: "0px", height: "100%" }}
    >
      <Table sx={{ minWidth: 700 }} aria-label="customized table" stickyHeader>
        <TableHead>
          <TableRow
            sx={{
              "& th": {
                color: "#fff",
                backgroundColor: "#1976d2",
                textAlign: "center",
                fontSize: "1.15rem",
              },
            }}
          >
            {columns.map((column, index) => (
              <TableCell key={index}>{String(column)}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow
              key={index}
              sx={{ background: index % 2 !== 0 ? "#f0f7ff" : "inherit" }}
            >
              {columns.map((column, index) => (
                <TableCell
                  key={index}
                  component="th"
                  scope="row"
                  align="center"
                >
                  {row[column]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

