import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import { SortDirection, SortOptions } from "../../constants/types";
import type { SortField } from "../../features/products/ProductTable";

type Props = {
  field: SortField;
  dir: SortDirection;
  onFieldChange: (f: SortField) => void;
  onDirChange: (d: SortDirection) => void;
};

export function SortControls({
  field,
  dir,
  onFieldChange,
  onDirChange,
}: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.5,
        flexWrap: "wrap",
        alignItems: "flex-start",
      }}
    >
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>Sort</InputLabel>
        <Select
          label="Sort"
          value={field}
          onChange={(e) => onFieldChange(e.target.value as SortField)}
        >
          {SortOptions.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 80 }} disabled={!field}>
        <InputLabel>Direction</InputLabel>
        <Select
          label="Direction"
          value={dir}
          onChange={(e) => onDirChange(e.target.value as SortDirection)}
        >
          <MenuItem value={SortDirection.ASC}>Asc</MenuItem>
          <MenuItem value={SortDirection.DESC}>Desc</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
