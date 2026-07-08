import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import { ProductTable } from "./features/products/ProductTable";

export function App() {
  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 5 } }}>
      <Box
        sx={{
          mb: 4,
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Avatar
          sx={{
            width: 52,
            height: 52,
            bgcolor: "primary.main",
            boxShadow: "0 8px 20px -6px rgba(124,58,237,0.6)",
          }}
        >
          <Inventory2RoundedIcon />
        </Avatar>
        <Box>
          <Typography variant="h4" component="h1">
            Product Catalog
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Search, filter, and sort thousands of products in real time
          </Typography>
        </Box>
      </Box>

      <ProductTable />
    </Container>
  );
}
