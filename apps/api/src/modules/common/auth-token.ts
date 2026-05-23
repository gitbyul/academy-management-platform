import { createParamDecorator, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import type { Request } from "express";

export const AUTH_COOKIE = "academy_session";

export const CurrentMemberId = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  const request = context.switchToHttp().getRequest<Request>();
  const memberId = request.cookies?.[AUTH_COOKIE] ?? request.header("x-member-id");
  if (!memberId || typeof memberId !== "string") {
    throw new UnauthorizedException("로그인이 필요합니다.");
  }
  return memberId;
});
