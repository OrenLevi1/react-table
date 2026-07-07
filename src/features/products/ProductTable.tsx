import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchProducts } from "../../api/products";
import type { Product, ProductsResponse } from "../../api/products";
import { SearchBar } from "../../components/ui/SearchBar";
import { CategorySelectContainer } from "./CategorySelectContainer";
import { SortControls } from "../../components/ui/SortControls";
import { PaginationControls } from "../../components/ui/PaginationControls";
import { GenericTable } from "../../components/table/GenericTable";
import type { Column } from "../../components/table/GenericTable";
import { SortDirection, PageSize } from "../../constants/types";
import styles from "./ProductTable.module.scss";
import Box from "@mui/material/Box";
import { useDebounce } from "../../hooks/useDebounce";

export type SortField = "title" | "price" | "rating" | "";

const PRODUCT_COLUMNS: Column<Product>[] = [
  { key: "title", header: "Title" },
  { key: "brand", header: "Brand" },
  { key: "price", header: "Price", render: (p) => `$${p.price}` },
  { key: "rating", header: "Rating" },
  { key: "category", header: "Category" },
];

export function ProductTable() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState<number>(PageSize.MEDIUM);
  const [searchInput, setSearchInput] = useState("");
  const [category, setCategory] = useState("");
  const [sortField, setSortField] = useState<SortField>("");
  const [sortDir, setSortDir] = useState<SortDirection>(SortDirection.ASC);

  const debouncedSearch = useDebounce(searchInput);

  const { data, isLoading, isFetching, isError } = useQuery<
    ProductsResponse,
    Error
  >({
    queryKey: [
      "products",
      { page, limit, search: debouncedSearch, category, sortField, sortDir },
    ],
    queryFn: () =>
      fetchProducts({
        page,
        limit,
        search: debouncedSearch,
        category,
        sortBy: sortField || undefined,
        order: sortDir,
      }),
    placeholderData: keepPreviousData,
  });

  const items = data?.products ?? [];
  const total = data?.total ?? 0;

  if (isLoading) return <div>Loading products...</div>;
  if (isError && !data) return <div>Failed to load products.</div>;

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <Box className={styles.container}>
      <Box className={styles.controls}>
        <Box className={styles.leftControls}>
          <SearchBar
            value={searchInput}
            onChange={(value) => {
              setSearchInput(value);
              setPage(1);
            }}
            sx={{ minWidth: 240 }}
          />
          <CategorySelectContainer
            value={category}
            onChange={(v) => {
              setCategory(v);
              setPage(1);
            }}
          />
          <SortControls
            field={sortField}
            dir={sortDir}
            onFieldChange={setSortField}
            onDirChange={setSortDir}
          />
        </Box>

        <Box className={styles.rightControls}>
          <div>
            Total: {total} items{isFetching ? " (updating…)" : ""}
          </div>
        </Box>
      </Box>

      <GenericTable columns={PRODUCT_COLUMNS} data={items} />

      <Box className={styles.pagination}>
        <PaginationControls
          page={page}
          totalPages={totalPages}
          pageSize={limit}
          onPageChange={setPage}
          onPageSizeChange={(s) => {
            setLimit(s);
            setPage(1);
          }}
        />
      </Box>
    </Box>
  );
}
