import { prisma } from "../../lib/prisma";
import { AppError } from "../../lib/utils/AppError";

const createBooking = async (slotId: string, guestId: string) => {
    return prisma.$transaction(async (tx) => {
      const slot = await tx.availabilitySlot.findUnique({
        where: { id: slotId },
      });

      if (!slot) throw new AppError(404, "Slot not found");
      if (slot.hostId === guestId) throw new AppError(400, "You cannot book your own slot");
      if (slot.isBooked) throw new AppError(409, "This slot is already booked");

      await tx.availabilitySlot.update({
        where: { id: slotId },
        data: { isBooked: true },
      });

      return tx.booking.create({
        data: {
          slotId,
          guestId,
          roomName: `mukalama-${crypto.randomUUID()}`,
        },
        include: { slot: true },
      });
    });
}


export const bookingService = {
  createBooking
}