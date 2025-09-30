import {
  IsDefined,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class SendEmailDto {
  @IsString()
  @IsDefined()
  @IsNotEmpty()
  @MaxLength(50, { message: "First name can not exceed 50 characters." })
  @MinLength(1, { message: "First name can not shorter than 1 character." })
  firstName!: string;

  @IsString()
  @IsDefined()
  @IsNotEmpty()
  @MaxLength(50, { message: "First name can not exceed 50 characters." })
  @MinLength(1, { message: "First name can not shorter than 1 character." })
  lastName!: string;

  @IsString()
  @IsDefined()
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(100, { message: "Email can not exceed 100 characters." })
  @MinLength(10, { message: "Email can not be shorter than 10 characters." })
  email!: string;

  @IsString()
  @IsOptional()
  @MaxLength(50, { message: "Phone number can not exceed 50 characters." })
  @MinLength(10, {
    message: "Phone number can not be less than 10 characters.",
  })
  phoneNumber!: string;

  @IsString()
  @IsDefined()
  @IsNotEmpty()
  @MaxLength(1000, { message: "Message can not exceed 1000 characters." })
  @MinLength(10, { message: "Message can not be less than 10 characters." })
  message!: string;
}
