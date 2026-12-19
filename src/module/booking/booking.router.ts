import { Router } from "express";
import { requireAuth } from "../../lib/middleware/requireAuth";
import { bookingController } from "./booking.controller";

const router = Router();

router.post("/create", requireAuth, bookingController.createBooking);

router.get("/my-bookings", requireAuth, bookingController.myBookings);

router.get("/:id/token", requireAuth, bookingController.getToken);

export const bookingRouter = router;