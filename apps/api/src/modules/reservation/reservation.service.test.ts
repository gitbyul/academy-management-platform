import { BadRequestException } from "@nestjs/common";
import { beforeEach, describe, expect, it } from "vitest";
import { DataStore } from "../data/data.store.js";
import { ReservationService } from "./reservation.service.js";

describe("ReservationService", () => {
  let store: DataStore;
  let service: ReservationService;
  let memberId: string;

  beforeEach(() => {
    store = new DataStore();
    service = new ReservationService(store);
    memberId = store.createMember({
      name: "홍길동",
      phoneNumber: "01012345678",
      passwordHash: "hash"
    }).id;
  });

  it("creates a practice room reservation", () => {
    const reservation = service.reservePracticeRoom(memberId, "slot-room-a-10");
    expect(reservation.type).toBe("practice_room");
    expect(reservation.memberId).toBe(memberId);
  });

  it("blocks duplicate reservations for a full slot", () => {
    service.reservePracticeRoom(memberId, "slot-room-a-10");
    const secondMember = store.createMember({
      name: "김회원",
      phoneNumber: "01011112222",
      passwordHash: "hash"
    }).id;
    expect(() => service.reservePracticeRoom(secondMember, "slot-room-a-10")).toThrow(BadRequestException);
  });

  it("creates a lesson reservation", () => {
    const reservation = service.reserveLesson(memberId, "slot-lesson-pitch-12");
    expect(reservation.type).toBe("lesson");
  });
});
