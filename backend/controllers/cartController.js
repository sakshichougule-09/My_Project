const db = require("../db");

// ADD TO CART
exports.addToCart = (req, res) => {
  console.log("👉 API HIT");
  console.log("👉 BODY:", req.body);

  const { id, title, price, img } = req.body;

  if (!id || !title || !price) {
    return res.status(400).json({ message: "Missing product data" });
  }

  // Check if product already in cart
  const checkQuery =
    "SELECT * FROM cart WHERE product_id = ?";

  db.query(checkQuery, [id], (err, result) => {
    if (err) {
      console.error("❌ CHECK ERROR:", err);
      return res.status(500).json(err);
    }

    if (result.length > 0) {
      // Increase quantity
      const updateQuery =
        "UPDATE cart SET quantity = quantity + 1 WHERE product_id = ?";

      db.query(updateQuery, [id], (err) => {
        if (err) {
          console.error("❌ UPDATE ERROR:", err);
          return res.status(500).json(err);
        }
        return res.json({ message: "Quantity updated" });
      });
    } else {
      // Insert new product
      const insertQuery = `
        INSERT INTO cart
        (product_id, product_name, price, image, quantity)
        VALUES (?, ?, ?, ?, ?)
      `;

      db.query(
        insertQuery,
        [id, title, price, img, 1],
        (err, result) => {
          if (err) {
            console.error("❌ INSERT ERROR:", err);
            return res.status(500).json(err);
          }
          return res.status(201).json({ message: "Product added to cart" });
        }
      );
    }
  });
};

// GET CART PRODUCTS
exports.getCart = (req, res) => {
  db.query("SELECT * FROM cart", (err, result) => {
    if (err) {
      console.error("❌ FETCH ERROR:", err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
};

// REMOVE FROM CART
exports.removeFromCart = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM cart WHERE product_id = ?",
    [id],
    (err) => {
      if (err) {
        console.error("❌ DELETE ERROR:", err);
        return res.status(500).json(err);
      }
      res.json({ message: "Product removed" });
    }
  );
};
