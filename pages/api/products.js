// pages/api/products.js
import dbConnect from "../../lib/mongodb";
import Product from "../../models/Product";

export default async function handler(req, res) {
  await dbConnect();

  try {
    if (req.method === "GET") {
      const products = await Product.find({});
      return res.status(200).json(products); // always an array
    }

    if (req.method === "POST") {
      const product = new Product(req.body);
      await product.save();
      return res.status(201).json(product);
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API error:", err);
    // return empty array instead of object
    return res.status(500).json([]);
  }
}