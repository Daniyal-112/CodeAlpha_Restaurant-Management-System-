import Order from "../models/order.js";
import Table from "../models/table.js";

export const placeOrder = async (req, res) => {
  try {
    const { tableId, items } = req.body;

    const table = await Table.findById(tableId);
    if (!table || !table.isAvailable) {
      return res.status(400).json({
        message: "Table not available",
      });
    }

    let total = 0;
    for (let item of items) {
      total += item.price * item.quantity;
    }

    const order = await Order.create({
      table: tableId,
      items,
      totalAmount: total,
    });

    table.isAvailable = false;
    await table.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const completeOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    order.status = "completed";
    await order.save();

    const table = await Table.findById(order.table);
    table.isAvailable = true;
    await table.save();

    res.json({
      message: "Order completed",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const dailySales = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const orders = await Order.find({
      createdAt: { $gte: today },
      status: "completed",
    });

    let totalSales = 0;
    orders.forEach((order) => {
      totalSales += order.totalAmount;
    });

    res.json({
      totalOrders: orders.length,
      totalSales,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
