import Inventory from "../models/inventory.js";

export const addInventory = async (req, res) => {
  try {
    const item = await Inventory.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateInventory = async (req, res) => {
  try {
    const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const lowStock = async (req, res) => {
  try {
    const items = await Inventory.find({
      quantity: { $lt: 5 },
    });

    res.json({
      message: "Low stock items",
      items,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
