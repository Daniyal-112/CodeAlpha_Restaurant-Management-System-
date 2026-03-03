import express from "express";
import { addTable, getTables } from "../controllers/tableController.js";

const router = express.Router();


router.post("/", addTable);
router.get("/", getTables);

export default router;