import { z } from "zod";

export const lessonTypeCodes = ["makeup", "pitch", "pronunciation"] as const;
export type LessonTypeCode = (typeof lessonTypeCodes)[number];

export const reservationTypes = ["practice_room", "lesson"] as const;
export type ReservationType = (typeof reservationTypes)[number];

export const reservationStatuses = ["reserved", "cancelled"] as const;
export type ReservationStatus = (typeof reservationStatuses)[number];

export type Member = {
  id: string;
  name: string;
  phoneNumber: string;
  createdAt: string;
  updatedAt: string;
};

export type PracticeRoom = {
  id: string;
  name: string;
  capacity: number;
  description: string;
};

export type LessonType = {
  id: string;
  code: LessonTypeCode;
  name: string;
  capacity: number;
  durationMinutes: number;
};

export type AvailabilitySlot = {
  id: string;
  targetType: ReservationType;
  targetId: string;
  startsAt: string;
  endsAt: string;
  capacity: number;
};

export type Reservation = {
  id: string;
  memberId: string;
  type: ReservationType;
  targetId: string;
  slotId: string;
  startsAt: string;
  endsAt: string;
  status: ReservationStatus;
  createdAt: string;
};

export type ApiEnvelope<T> = {
  data: T | null;
  meta?: Record<string, unknown>;
  error: { code: string; message: string } | null;
};

export const phoneNumberSchema = z
  .string()
  .regex(/^01[016789]\d{7,8}$/, "휴대폰 연락처 형식이 올바르지 않습니다.");

export const signupSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다."),
  phoneNumber: phoneNumberSchema,
  password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다.")
});

export const loginSchema = z.object({
  phoneNumber: phoneNumberSchema,
  password: z.string().min(1, "비밀번호를 입력하세요.")
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  phoneNumber: phoneNumberSchema.optional()
});

export const createReservationSchema = z.object({
  slotId: z.string().min(1, "예약 슬롯을 선택하세요.")
});

export function overlaps(
  left: { startsAt: Date; endsAt: Date },
  right: { startsAt: Date; endsAt: Date }
) {
  return left.startsAt < right.endsAt && right.startsAt < left.endsAt;
}

export function envelope<T>(data: T, meta?: Record<string, unknown>): ApiEnvelope<T> {
  return { data, meta, error: null };
}

export function errorEnvelope(code: string, message: string): ApiEnvelope<never> {
  return { data: null, error: { code, message } };
}
