import { prisma } from "../../lib/prisma";
import { AppError } from "../../lib/utils/AppError";

interface CreateSlotInput {
  hostId: string;
  language: string;
  level: string;
  startTime: string;
  endTime: string;
}

interface ListSlotsFilter {
  language?: string;
  level?: string;
}

const createSlot = async (input: CreateSlotInput) => {
    const start = new Date(input.startTime);
    const end = new Date(input.endTime);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
      throw new AppError(400, "Invalid startTime or endTime");
    }

   const newSlot = await  prisma.availabilitySlot.create({
      data: {
        hostId: input.hostId,
        language: input.language,
        level: input.level,
        startTime: start,
        endTime: end,
      },
    });

    return newSlot;
}

const getSlots = async (filter: ListSlotsFilter) => {

    return prisma.availabilitySlot.findMany({
      where: {
        isBooked: false,
        startTime: { gt: new Date() },
        ...(filter.language ? { language: filter.language } : {}),
        ...(filter.level ? { level: filter.level } : {}),
      },
      include: {
        host: {
          select: { id: true, name: true, nativeLang: true, learningLang: true },
        },
      },
      orderBy: { startTime: "asc" },
    });
  }


  const updateSlot = async (slotId: string, hostId: string, updateData: Partial<CreateSlotInput>) => {
    const slot = await prisma.availabilitySlot.findUnique({
      where: { id: slotId },
    });

    if (!slot) throw new AppError(404, "Slot not found");
    if (slot.hostId !== hostId) throw new AppError(403, "This is not your slot");
    if (slot.isBooked) throw new AppError(400, "Cannot update a booked slot");

    const updatedSlot = await prisma.availabilitySlot.update({
      where: { id: slotId },
      data: updateData,
    });

    return updatedSlot;
  }

  const deleteSlot =async (slotId: string, hostId: string) => {
    const slot = await prisma.availabilitySlot.findUnique({
      where: { id: slotId },
    });

    // console.log("Slot to delete:", slot); // Debugging line

    if (!slot) throw new AppError(404, "Slot not found");
    if (slot.hostId !== hostId) throw new AppError(403, "Not allowed to delete this slot");
    if (slot.isBooked) throw new AppError(400, "Cannot delete a booked slot");

    return prisma.availabilitySlot.delete({
      where: { id: slotId },
    });
  }



export const slotService = {
  createSlot,
  getSlots,
  updateSlot,
  deleteSlot
}