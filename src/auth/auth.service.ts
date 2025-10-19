import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ){}

    // handle the new user registration
    async register(registerDto: RegisterDto){
        const {email, password} = registerDto
        const existUser = await this.prisma.user.findUnique({ where: { email } })
        if(existUser){
            throw new ConflictException('User with this email already exists')
        }

        const hashPassword = await bcrypt.hash(password, 10)
        const newlyCreatedUser = await this.prisma.user.create({
            data: {
                email,
                password: hashPassword
            }
        })
        const {password: _, ...result} = newlyCreatedUser
        return result
    }

    async login(loginDto: LoginDto){
        const {email, password} = loginDto;
        const user = await this.prisma.user.findUnique({where: {email}});
        if(!user){
            throw new NotFoundException('User not found');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            throw new UnauthorizedException('Invalid credentials');
        }

        const token = this.jwtService.sign({ userId: user.id });
        const {password: _, ...result} = user;
        return { ...result, token };
    }
}
