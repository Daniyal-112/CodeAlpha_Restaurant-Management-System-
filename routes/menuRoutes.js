import express from "express";
import { addMenuItem, getMenuItems } from "../controllers/menuController.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();


router.post("/", isAdmin, addMenuItem);
router.get("/", getMenuItems);

export default router;