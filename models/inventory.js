import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  itemName: String,
  quantity: Number,
});

export default mongoose.model("Inventory", inventorySchema);
