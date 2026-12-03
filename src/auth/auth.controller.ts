import { Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";

@Controller('auth')
export class AuthController{
    constructor(private authService: AuthService){}

    @Post('/signup')
    signup(){
        return {message: 'I am signing up'}
    }

    @Post('/signin')
    signin(){
    return {message: 'I am signed in'};
    }
}