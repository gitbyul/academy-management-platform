import { Body, Controller, Get, Inject, Patch } from "@nestjs/common";
import { envelope } from "../common/api-response.js";
import { CurrentMemberId } from "../common/auth-token.js";
import { DataStore } from "../data/data.store.js";
import { UpdateMeDto } from "./dto.js";

@Controller()
export class MemberController {
  constructor(@Inject(DataStore) private readonly store: DataStore) {}

  @Get("me")
  me(@CurrentMemberId() memberId: string) {
    return envelope(this.store.getPublicMember(memberId));
  }

  @Patch("me")
  updateMe(@CurrentMemberId() memberId: string, @Body() dto: UpdateMeDto) {
    return envelope(this.store.updateMember(memberId, dto));
  }
}
