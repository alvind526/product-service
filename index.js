import express from "express";
const app = express();

app.get("/api/products/:id", (req, res) => {
  const { id } = req.params;
  res.json({ id, name: "Wireless Mouse", price: 29.99 });
});

app.listen(3001, () => console.log("Product Service running on port 3001"));
