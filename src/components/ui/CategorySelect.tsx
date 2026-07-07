import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import type { Category } from "../../api/products";

type Props = {
  categories: Category[] | undefined;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  placeholder?: string;
};

export function CategorySelect({
  categories,
  value,
  onChange,
  disabled,
  placeholder,
}: Props) {
  return (
    <FormControl size="small" sx={{ minWidth: 220 }} disabled={disabled}>
      <InputLabel>Category</InputLabel>
      <Select
        label="Category"
        value={value}
        renderValue={(selected) => {
          if (placeholder) return placeholder;
          return selected
            ? (categories?.find((c) => c.slug === selected)?.name ?? selected)
            : "No category";
        }}
        onChange={(e) => onChange(e.target.value as string)}
      >
        <MenuItem value="">No category</MenuItem>
        {categories?.map((c) => (
          <MenuItem key={c.slug} value={c.slug}>
            {c.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
