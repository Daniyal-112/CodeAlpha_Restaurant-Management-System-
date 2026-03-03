import Table from "../models/table.js";

export const addTable = async (req, res) => {
  try {
    const table = await Table.create(req.body);
    res.status(201).json(table);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getTables = async (req, res) => {
  try {
    const tables = await Table.find();
    res.json(tables);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
