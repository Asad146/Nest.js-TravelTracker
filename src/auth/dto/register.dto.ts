import { IsEmail, IsString, MinLength } from 'class-validator';


export class RegisterDto{

    @IsEmail({}, {message: "please provide a valid email address"})
    email: string

    @IsString()
    @MinLength(6, {message: "Password must be 6 characters Long"})
    password: string
}