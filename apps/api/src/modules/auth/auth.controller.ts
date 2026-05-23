import { Body, Controller, HttpCode, Inject, Post, Res } from "@nestjs/common";
import type { Response } from "express";
import { envelope } from "../common/api-response.js";
import { AUTH_COOKIE } from "../common/auth-token.js";
import { AuthService } from "./auth.service.js";
import { LoginDto, SignupDto } from "./dto.js";

@Controller("auth")
export class AuthController {
  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  @Post("signup")
  async signup(@Body() dto: SignupDto, @Res({ passthrough: true }) response: Response) {
    const member = await this.authService.signup(dto);
    response.cookie(AUTH_COOKIE, member.id, {
      httpOnly: true,
      sameSite: "lax",
      secure: false
    });
    return envelope(member);
  }

  @Post("login")
  @HttpCode(200)
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) response: Response) {
    const member = await this.authService.login(dto);
    response.cookie(AUTH_COOKIE, member.id, {
      httpOnly: true,
      sameSite: "lax",
      secure: false
    });
    return envelope(member);
  }

  @Post("logout")
  @HttpCode(200)
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie(AUTH_COOKIE);
    return envelope({ ok: true });
  }
}
