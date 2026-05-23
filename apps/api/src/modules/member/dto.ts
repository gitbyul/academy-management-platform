import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, Matches, MinLength } from "class-validator";

export class UpdateMeDto {
  @ApiPropertyOptional({ example: "홍길동" })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @ApiPropertyOptional({ example: "01099998888" })
  @IsOptional()
  @IsString()
  @Matches(/^01[016789]\d{7,8}$/)
  phoneNumber?: string;
}
