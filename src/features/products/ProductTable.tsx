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
import { categoryColor } from "./categoryColor";
import styles from "./ProductTable.module.scss";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Rating from "@mui/material/Rating";
import Alert from "@mui/material/Alert";
import Skeleton from "@mui/material/Skeleton";
import LinearProgress from "@mui/material/LinearProgress";
import InventoryOutlinedIcon from "@mui/icons-material/InventoryOutlined";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import { useDebounce } from "../../hooks/useDebounce";

export type SortField = "title" | "price" | "rating" | "";

const PRODUCT_COLUMNS: Column<Product>[] = [
  {
    key: "title",
    header: "Product",
    render: (p) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar
          variant="rounded"
          src={p.thumbnail}
          alt={p.title}
          sx={{ width: 42, height: 42, bgcolor: "grey.100" }}
        >
          <InventoryOutlinedIcon fontSize="small" color="disabled" />
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
            {p.title}
          </Typography>
          {p.brand && (
            <Typography variant="caption" color="text.secondary">
              {p.brand}
            </Typography>
          )}
        </Box>
      </Box>
    ),
  },
  {
    key: "price",
    header: "Price",
    render: (p) => (
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          ${p.price.toFixed(2)}
        </Typography>
        {!!p.discountPercentage && (
          <Typography variant="caption" sx={{ color: "success.main", fontWeight: 700 }}>
            -{Math.round(p.discountPercentage)}%
          </Typography>
        )}
      </Box>
    ),
  },
  {
    key: "rating",
    header: "Rating",
    render: (p) =>
      p.rating != null ? (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Rating value={p.rating} precision={0.1} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">
            {p.rating.toFixed(1)}
          </Typography>
        </Box>
      ) : null,
  },
  {
    key: "category",
    header: "Category",
    render: (p) => {
      if (!p.category) return null;
      const { bg, fg } = categoryColor(p.category);
      return (
        <Chip
          label={p.category}
          size="small"
          sx={{ bgcolor: bg, color: fg, fontWeight: 600, textTransform: "capitalize" }}
        />
      );
    },
  },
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
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <Paper elevation={0} className={styles.container}>
      <Box sx={{ height: 3 }}>
        {isFetching && <LinearProgress color="primary" />}
      </Box>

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
          <Chip
            label={`${total.toLocaleString()} product${total === 1 ? "" : "s"}`}
            color="primary"
            variant="outlined"
            size="small"
          />
        </Box>
      </Box>

      {isLoading ? (
        <Box sx={{ px: 2, pb: 2 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={56} sx={{ mb: 1, borderRadius: 2 }} />
          ))}
        </Box>
      ) : isError && !data ? (
        <Alert severity="error" sx={{ mx: 2, mb: 2, borderRadius: 2 }}>
          Something went wrong while loading products. Please try again.
        </Alert>
      ) : items.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
            py: 8,
            color: "text.secondary",
          }}
        >
          <SearchOffRoundedIcon sx={{ fontSize: 40 }} />
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            No products found
          </Typography>
          <Typography variant="body2">
            Try adjusting your search or category filter.
          </Typography>
        </Box>
      ) : (
        <GenericTable columns={PRODUCT_COLUMNS} data={items} />
      )}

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
    </Paper>
  );
}
