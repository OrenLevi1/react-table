import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import type { Category } from "../../api/products";

type Props = {
  categories: Category[] | undefined;
  value: string;
  onChange: (v: string) => void;
};

export function CategorySelect({ categories, value, onChange }: Props) {
  return (
    <FormControl size="small" sx={{ minWidth: 220 }}>
      <InputLabel>Category</InputLabel>
      <Select
        label="Category"
        value={value}
        renderValue={(selected) =>
          categories?.find((c) => c.slug === selected)?.name ?? selected
        }
        onChange={(e) => onChange(e.target.value as string)}
      >
        {categories?.map((c) => (
          <MenuItem key={c.slug} value={c.slug}>
            {c.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
