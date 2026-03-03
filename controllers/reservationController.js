import Reservation from "../models/reservation.js";
import Table from "../models/table.js";

export const reserveTable = async (req, res) => {
  try {
    const { tableId, customerName, date } = req.body;

    const table = await Table.findById(tableId);
    if (!table || !table.isAvailable) {
      return res.status(400).json({
        message: "Table not available",
      });
    }

    const reservation = await Reservation.create({
      customerName,
      table: tableId,
      date,
    });

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
