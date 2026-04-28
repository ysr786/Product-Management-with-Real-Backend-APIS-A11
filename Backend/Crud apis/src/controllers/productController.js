let products = [
  { id: 1, name: "Lemon", price: 100 },
  { id: 2, name: "Ketchup", price: 200 }
];

// GET ALL
exports.getAllProducts = (req, res) => {
  res.json(products);
};

// GET SINGLE
exports.getProductById = (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

// CREATE
exports.createProduct = (req, res) => {
  const { name, price } = req.body;

  const newProduct = {
    id: products.length + 1,
    name,
    price
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};

// UPDATE
exports.updateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.name = name || product.name;
  product.price = price || product.price;

  res.json(product);
};

// DELETE
exports.deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(index, 1);

  res.json({
    message: "Product deleted",
    product: deletedProduct
  });
};