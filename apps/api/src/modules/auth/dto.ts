import { ApiProperty } from "@nestjs/swagger";
import { IsString, Matches, MinLength } from "class-validator";

export class SignupDto {
  @ApiProperty({ example: "홍길동" })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({ example: "01012345678" })
  @IsString()
  @Matches(/^01[016789]\d{7,8}$/)
  phoneNumber!: string;

  @ApiProperty({ example: "password123" })
  @IsString()
  @MinLength(8)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ example: "01012345678" })
  @IsString()
  @Matches(/^01[016789]\d{7,8}$/)
  phoneNumber!: string;

  @ApiProperty({ example: "password123" })
  @IsString()
  @MinLength(1)
  password!: string;
}
