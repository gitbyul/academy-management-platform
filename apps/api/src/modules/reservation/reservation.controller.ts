import { Body, Controller, Get, Inject, Param, Post } from "@nestjs/common";
import { envelope } from "../common/api-response.js";
import { CurrentMemberId } from "../common/auth-token.js";
import { CreateReservationDto } from "./dto.js";
import { ReservationService } from "./reservation.service.js";

@Controller()
export class ReservationController {
  constructor(@Inject(ReservationService) private readonly reservationService: ReservationService) {}

  @Get("practice-rooms")
  practiceRooms() {
    return envelope(this.reservationService.practiceRooms());
  }

  @Get("practice-rooms/:id/availability")
  practiceRoomAvailability(@Param("id") id: string) {
    return envelope(this.reservationService.availabilityForPracticeRoom(id));
  }

  @Post("practice-room-reservations")
  reservePracticeRoom(@CurrentMemberId() memberId: string, @Body() dto: CreateReservationDto) {
    return envelope(this.reservationService.reservePracticeRoom(memberId, dto.slotId));
  }

  @Get("lesson-types")
  lessonTypes() {
    return envelope(this.reservationService.lessonTypes());
  }

  @Get("lesson-types/:id/availability")
  lessonTypeAvailability(@Param("id") id: string) {
    return envelope(this.reservationService.availabilityForLessonType(id));
  }

  @Post("lesson-reservations")
  reserveLesson(@CurrentMemberId() memberId: string, @Body() dto: CreateReservationDto) {
    return envelope(this.reservationService.reserveLesson(memberId, dto.slotId));
  }

  @Get("reservations/me")
  myReservations(@CurrentMemberId() memberId: string) {
    return envelope(this.reservationService.memberReservations(memberId));
  }
}
