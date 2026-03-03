import mongoose from "mongoose";

const tableSchema = new mongoose.Schema({
  tableNumber: Number,
  capacity: Number,
  isAvailable: {
    type: Boolean,
    default: true,
  },
});

export default mongoose.model("Table", tableSchema);
