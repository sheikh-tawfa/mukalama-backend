import { AccessToken } from "livekit-server-sdk";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../lib/utils/AppError";

const JOIN_WINDOW_MINUTES = 10;

const createBooking = async (slotId: string, guestId: string) => {
  return prisma.$transaction(async (tx) => {
    const slot = await tx.availabilitySlot.findUnique({
      where: { id: slotId },
    });

    if (!slot) throw new AppError(404, "Slot not found");
    if (slot.hostId === guestId) throw new AppError(400, "You cannot book your own slot");
    if (slot.isBooked) throw new AppError(409, "This slot is already booked");
    if (slot.startTime <= new Date()) {
      throw new AppError(400, "Cannot book a slot that has already started");
    }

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

const myBookings = async (userId: string) => {
return prisma.booking.findMany({
    where: {
      OR: [{ guestId: userId }, { slot: { hostId: userId } }],
    },
    include: {
      guest: {
        select: { id: true, name: true, nativeLang: true, learningLang: true },
      },
      slot: {
        include: {
          host: {
            select: { id: true, name: true, nativeLang: true, learningLang: true },
          },
        },
      },
    },
    orderBy: { slot: { startTime: "asc" } },
  });
}

const getVideoToken = async (bookingId: string, userId: string) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      guest: { select: { id: true, name: true } },
      slot: {
        include: { host: { select: { id: true, name: true } } },
      },
    },
  });

  if (!booking) throw new AppError(404, "Booking not found");

  const isHost = booking.slot.hostId === userId;
  const isGuest = booking.guestId === userId;
  if (!isHost && !isGuest) {
    throw new AppError(403, "You are not a participant in this session");
  }

  const now = Date.now();
  const opensAt = booking.slot.startTime.getTime() - JOIN_WINDOW_MINUTES * 60_000;
  const closesAt = booking.slot.endTime.getTime();

  if (now < opensAt) {
    throw new AppError(
      403,
      `Room opens ${JOIN_WINDOW_MINUTES} minutes before start time`
    );
  }
  if (now > closesAt) {
    throw new AppError(403, "This session has already ended");
  }

  const participantName = isHost ? booking.slot.host.name : booking.guest.name;
  const at = new AccessToken(
    process.env.LIVEKIT_API_KEY!,
    process.env.LIVEKIT_API_SECRET!,
    {
      identity: userId,
      name: participantName,
      ttl: "1h",
    }
  );

  at.addGrant({
    room: booking.roomName,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
  });

  return {
    token: await at.toJwt(),
    url: process.env.LIVEKIT_URL!,
    roomName: booking.roomName,
  };
};


export const bookingService = {
  createBooking,
  myBookings,
  getVideoToken
}
