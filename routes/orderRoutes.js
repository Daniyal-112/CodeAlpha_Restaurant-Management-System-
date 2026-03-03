import express from "express";
import {
  placeOrder,
  completeOrder,
  dailySales,
} from "../controllers/orderController.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", placeOrder);
router.put("/:id/complete", completeOrder);
router.get("/daily-sales", isAdmin, dailySales);

export default router;
