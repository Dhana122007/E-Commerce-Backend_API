const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Wireless Headphones", price: 1999, stock: 15 },
  { id: 2, name: "Mechanical Keyboard", price: 3499, stock: 10 },
  { id: 3, name: "USB-C Hub", price: 1299, stock: 25 }
];

let cart = [];
let orders = [];

app.get("/", (req, res) => {
  res.json({ message: "E-Commerce Backend API is running" });
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

app.post("/products", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || price == null) {
    return res.status(400).json({ error: "Name and price are required" });
  }
  const newProduct = {
    id: products.length + 1,
    name,
    price,
    stock: stock ?? 10
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.get("/cart", (req, res) => {
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ items: cart, totalAmount });
});

app.post("/cart", (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find((p) => p.id === Number(productId));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  const cartItem = {
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity: Number(quantity)
  };
  cart.push(cartItem);
  res.status(201).json({ message: "Added to cart", item: cartItem });
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  if (cart.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    orderId: orders.length + 1,
    items: [...cart],
    total,
    status: "Confirmed"
  };
  orders.push(order);
  cart = [];
  res.status(201).json({ message: "Order placed successfully", order });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});