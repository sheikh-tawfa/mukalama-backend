import { Router } from "express";
import { slotController } from "./slot.controller";
import { requireAuth } from "../../lib/middleware/requireAuth";

const router = Router();

router.post("/create",requireAuth, slotController.createSlot);
router.get("/list", slotController.getSlots);
router.patch("/update/:id",requireAuth, slotController.updateSlot);
router.delete("/delete/:id",requireAuth, slotController.deleteSlot);

export const slotRouter = router;