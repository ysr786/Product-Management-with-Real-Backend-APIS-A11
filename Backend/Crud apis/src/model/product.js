const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
     id: {
      type: Number,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true // createdAt, updatedAt automatically
  }
);

module.exports = mongoose.model("Product", productSchema);