import { BadRequestException, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { compare, hash } from "bcryptjs";
import { DataStore } from "../data/data.store.js";
import type { LoginDto, SignupDto } from "./dto.js";

@Injectable()
export class AuthService {
  constructor(@Inject(DataStore) private readonly store: DataStore) {}

  async signup(dto: SignupDto) {
    const existing = this.store.findMemberByPhone(dto.phoneNumber);
    if (existing) {
      throw new BadRequestException("이미 가입된 휴대폰 연락처입니다.");
    }

    const passwordHash = await hash(dto.password, 10);
    return this.store.createMember({
      name: dto.name,
      phoneNumber: dto.phoneNumber,
      passwordHash
    });
  }

  async login(dto: LoginDto) {
    const member = this.store.findMemberByPhone(dto.phoneNumber);
    if (!member) {
      throw new UnauthorizedException("휴대폰 연락처 또는 비밀번호가 올바르지 않습니다.");
    }

    const valid = await compare(dto.password, member.passwordHash);
    if (!valid) {
      throw new UnauthorizedException("휴대폰 연락처 또는 비밀번호가 올바르지 않습니다.");
    }

    return this.store.publicMember(member);
  }
}
