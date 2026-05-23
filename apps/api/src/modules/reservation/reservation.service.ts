import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { ReservationType } from "@academy/shared";
import { DataStore } from "../data/data.store.js";

@Injectable()
export class ReservationService {
  constructor(@Inject(DataStore) private readonly store: DataStore) {}

  practiceRooms() {
    return this.store.practiceRooms;
  }

  lessonTypes() {
    return this.store.lessonTypes;
  }

  availabilityForPracticeRoom(id: string) {
    return this.store.availableSlots("practice_room", id);
  }

  availabilityForLessonType(id: string) {
    return this.store.availableSlots("lesson", id);
  }

  reservePracticeRoom(memberId: string, slotId: string) {
    return this.reserve(memberId, slotId, "practice_room");
  }

  reserveLesson(memberId: string, slotId: string) {
    return this.reserve(memberId, slotId, "lesson");
  }

  memberReservations(memberId: string) {
    return this.store.reservations.filter((reservation) => reservation.memberId === memberId);
  }

  private reserve(memberId: string, slotId: string, type: ReservationType) {
    this.store.getPublicMember(memberId);
    const slot = this.store.slots.find((candidate) => candidate.id === slotId && candidate.targetType === type);
    if (!slot) {
      throw new NotFoundException("예약 가능한 슬롯을 찾지 못했습니다.");
    }

    const reservationCount = this.store.reservations.filter(
      (reservation) => reservation.slotId === slot.id && reservation.status === "reserved"
    ).length;
    if (reservationCount >= slot.capacity) {
      throw new BadRequestException("이미 예약이 완료된 시간입니다.");
    }

    return this.store.createReservation({
      memberId,
      type,
      targetId: slot.targetId,
      slotId: slot.id,
      startsAt: slot.startsAt,
      endsAt: slot.endsAt
    });
  }
}
