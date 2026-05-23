import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const baseDate = "2026-06-01";

async function main() {
  const roomA = await prisma.practiceRoom.upsert({
    where: { id: "room-vocal-a" },
    update: {},
    create: {
      id: "room-vocal-a",
      name: "Vocal Room A",
      capacity: 1,
      description: "개인 보컬 연습실"
    }
  });

  const roomB = await prisma.practiceRoom.upsert({
    where: { id: "room-piano-b" },
    update: {},
    create: {
      id: "room-piano-b",
      name: "Piano Room B",
      capacity: 2,
      description: "피아노가 있는 연습실"
    }
  });

  const lessonTypes = await Promise.all([
    prisma.lessonType.upsert({
      where: { code: "makeup" },
      update: {},
      create: { code: "makeup", name: "보강", capacity: 1, durationMinutes: 50 }
    }),
    prisma.lessonType.upsert({
      where: { code: "pitch" },
      update: {},
      create: { code: "pitch", name: "음정", capacity: 1, durationMinutes: 50 }
    }),
    prisma.lessonType.upsert({
      where: { code: "pronunciation" },
      update: {},
      create: { code: "pronunciation", name: "발음", capacity: 1, durationMinutes: 50 }
    })
  ]);

  for (const [index, room] of [roomA, roomB].entries()) {
    for (const hour of [10, 11, 13, 14, 15]) {
      await prisma.availabilitySlot.create({
        data: {
          targetType: "practice_room",
          practiceRoomId: room.id,
          startsAt: new Date(`${baseDate}T${String(hour + index).padStart(2, "0")}:00:00.000Z`),
          endsAt: new Date(`${baseDate}T${String(hour + index + 1).padStart(2, "0")}:00:00.000Z`),
          capacity: room.capacity
        }
      });
    }
  }

  for (const lessonType of lessonTypes) {
    for (const hour of [10, 12, 14]) {
      await prisma.availabilitySlot.create({
        data: {
          targetType: "lesson",
          lessonTypeId: lessonType.id,
          startsAt: new Date(`${baseDate}T${String(hour).padStart(2, "0")}:00:00.000Z`),
          endsAt: new Date(`${baseDate}T${String(hour + 1).padStart(2, "0")}:00:00.000Z`),
          capacity: lessonType.capacity
        }
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
