import express from "express";
import {
  addInventory,
  updateInventory,
  lowStock,
} from "../controllers/inventoryController.js";

import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", isAdmin, addInventory);
router.put("/:id", isAdmin, updateInventory);
router.get("/low-stock", isAdmin, lowStock);

export default router;
