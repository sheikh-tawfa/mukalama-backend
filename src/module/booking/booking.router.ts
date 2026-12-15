import { Router } from "express";
import { bookingController } from "./booking.controller";

const router = Router()

router.post("/create", bookingController.createBooking);

export const bookingRouter = router;