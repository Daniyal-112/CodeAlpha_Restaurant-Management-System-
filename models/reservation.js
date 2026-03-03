import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  customerName: String,
  table: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Table",
  },
  date: Date,
});

export default mongoose.model("Reservation", reservationSchema);
