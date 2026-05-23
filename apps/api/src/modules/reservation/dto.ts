import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";

export class CreateReservationDto {
  @ApiProperty({ example: "slot-room-a-10" })
  @IsString()
  @MinLength(1)
  slotId!: string;
}
