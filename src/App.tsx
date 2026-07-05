import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { ProductTable } from "./features/products/ProductTable";

export function App() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, textAlign: "center" }}>
        <Typography variant="h3" component="h1" gutterBottom>
          React Table — Products
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Data from DummyJSON via React Query (search, filter, pagination)
        </Typography>
      </Box>

      <ProductTable />
    </Container>
  );
}
