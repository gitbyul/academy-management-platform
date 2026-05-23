import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import type {
  AvailabilitySlot,
  LessonType,
  Member,
  PracticeRoom,
  Reservation,
  ReservationType
} from "@academy/shared";

type PrivateMember = Member & { passwordHash: string };

const now = () => new Date().toISOString();

@Injectable()
export class DataStore {
  private members: PrivateMember[] = [];

  readonly practiceRooms: PracticeRoom[] = [
    { id: "room-vocal-a", name: "Vocal Room A", capacity: 1, description: "개인 보컬 연습실" },
    { id: "room-piano-b", name: "Piano Room B", capacity: 2, description: "피아노가 있는 연습실" }
  ];

  readonly lessonTypes: LessonType[] = [
    { id: "lesson-makeup", code: "makeup", name: "보강", capacity: 1, durationMinutes: 50 },
    { id: "lesson-pitch", code: "pitch", name: "음정", capacity: 1, durationMinutes: 50 },
    { id: "lesson-pronunciation", code: "pronunciation", name: "발음", capacity: 1, durationMinutes: 50 }
  ];

  readonly slots: Array<AvailabilitySlot & { targetId: string }> = [
    {
      id: "slot-room-a-10",
      targetType: "practice_room",
      targetId: "room-vocal-a",
      startsAt: "2026-06-01T10:00:00.000Z",
      endsAt: "2026-06-01T11:00:00.000Z",
      capacity: 1
    },
    {
      id: "slot-room-a-11",
      targetType: "practice_room",
      targetId: "room-vocal-a",
      startsAt: "2026-06-01T11:00:00.000Z",
      endsAt: "2026-06-01T12:00:00.000Z",
      capacity: 1
    },
    {
      id: "slot-room-b-14",
      targetType: "practice_room",
      targetId: "room-piano-b",
      startsAt: "2026-06-01T14:00:00.000Z",
      endsAt: "2026-06-01T15:00:00.000Z",
      capacity: 2
    },
    {
      id: "slot-lesson-makeup-10",
      targetType: "lesson",
      targetId: "lesson-makeup",
      startsAt: "2026-06-01T10:00:00.000Z",
      endsAt: "2026-06-01T10:50:00.000Z",
      capacity: 1
    },
    {
      id: "slot-lesson-pitch-12",
      targetType: "lesson",
      targetId: "lesson-pitch",
      startsAt: "2026-06-01T12:00:00.000Z",
      endsAt: "2026-06-01T12:50:00.000Z",
      capacity: 1
    },
    {
      id: "slot-lesson-pronunciation-14",
      targetType: "lesson",
      targetId: "lesson-pronunciation",
      startsAt: "2026-06-01T14:00:00.000Z",
      endsAt: "2026-06-01T14:50:00.000Z",
      capacity: 1
    }
  ];

  readonly reservations: Reservation[] = [];

  findMemberByPhone(phoneNumber: string) {
    return this.members.find((member) => member.phoneNumber === phoneNumber);
  }

  createMember(input: { name: string; phoneNumber: string; passwordHash: string }) {
    const timestamp = now();
    const member: PrivateMember = {
      id: `member-${this.members.length + 1}`,
      name: input.name,
      phoneNumber: input.phoneNumber,
      passwordHash: input.passwordHash,
      createdAt: timestamp,
      updatedAt: timestamp
    };
    this.members.push(member);
    return this.publicMember(member);
  }

  publicMember(member: PrivateMember): Member {
    return {
      id: member.id,
      name: member.name,
      phoneNumber: member.phoneNumber,
      createdAt: member.createdAt,
      updatedAt: member.updatedAt
    };
  }

  getPublicMember(memberId: string) {
    const member = this.members.find((candidate) => candidate.id === memberId);
    if (!member) {
      throw new NotFoundException("회원을 찾지 못했습니다.");
    }
    return this.publicMember(member);
  }

  updateMember(memberId: string, input: { name?: string; phoneNumber?: string }) {
    const member = this.members.find((candidate) => candidate.id === memberId);
    if (!member) {
      throw new NotFoundException("회원을 찾지 못했습니다.");
    }
    if (input.phoneNumber && input.phoneNumber !== member.phoneNumber && this.findMemberByPhone(input.phoneNumber)) {
      throw new BadRequestException("이미 사용 중인 휴대폰 연락처입니다.");
    }
    member.name = input.name ?? member.name;
    member.phoneNumber = input.phoneNumber ?? member.phoneNumber;
    member.updatedAt = now();
    return this.publicMember(member);
  }

  availableSlots(type: ReservationType, targetId: string) {
    return this.slots
      .filter((slot) => slot.targetType === type && slot.targetId === targetId)
      .map((slot) => {
        const reserved = this.reservations.filter(
          (reservation) => reservation.slotId === slot.id && reservation.status === "reserved"
        ).length;
        return { ...slot, remaining: Math.max(slot.capacity - reserved, 0) };
      })
      .filter((slot) => slot.remaining > 0);
  }

  createReservation(input: Omit<Reservation, "id" | "status" | "createdAt">) {
    const reservation: Reservation = {
      id: `reservation-${this.reservations.length + 1}`,
      status: "reserved",
      createdAt: now(),
      ...input
    };
    this.reservations.push(reservation);
    return reservation;
  }
}
