import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../../api/products";
import type { Category } from "../../api/products";
import { CategorySelect } from "../../components/ui/CategorySelect";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function CategorySelectContainer({ value, onChange }: Props) {
  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery<Category[], Error>({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const placeholder = isLoading
    ? "Loading categories…"
    : isError
      ? "Categories unavailable"
      : undefined;

  return (
    <CategorySelect
      categories={categories}
      value={value}
      onChange={onChange}
      disabled={isLoading || isError}
      placeholder={placeholder}
    />
  );
}
