import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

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
      placeholder="Search products…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={sx}
      autoFocus
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon fontSize="small" sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
