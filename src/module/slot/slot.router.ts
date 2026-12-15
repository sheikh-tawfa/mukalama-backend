import { Router } from "express";
import { slotController } from "./slot.controller";

const router = Router();

router.post("/create", slotController.createSlot);
router.get("/list", slotController.getSlots);

export const slotRouter = router;