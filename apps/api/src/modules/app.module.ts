import { Module } from "@nestjs/common";
import { AuthController } from "./auth/auth.controller.js";
import { AuthService } from "./auth/auth.service.js";
import { DataStore } from "./data/data.store.js";
import { MemberController } from "./member/member.controller.js";
import { ReservationController } from "./reservation/reservation.controller.js";
import { ReservationService } from "./reservation/reservation.service.js";

@Module({
  controllers: [AuthController, MemberController, ReservationController],
  providers: [DataStore, AuthService, ReservationService]
})
export class AppModule {}
