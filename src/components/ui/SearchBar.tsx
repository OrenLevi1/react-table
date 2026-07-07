import TextField from "@mui/material/TextField";

import type { SxProps } from "@mui/system";

type Props = {
  value: string;
  onChange: (v: string) => void;
  sx?: SxProps;
};

export function SearchBar({ value, onChange, sx }: Props) {
  return (
    <TextField
      variant="outlined"
      size="small"
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={sx}
      autoFocus
    />
  );
}
