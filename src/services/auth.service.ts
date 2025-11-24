import { prisma } from "../prisma/client";
import bcrypt from 'bcrypt';
import { generateToken } from "../helpers/jwt";

export const authService = {
    async register(email: string, password: string){
        const found = await prisma.user.findUnique({
            where: {
                email
            }
        })
        if (found){
            throw new Error('Email already exists')
        
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            role: 'VISITOR'}
    },)
return user

}, 
async login(email: string, password: string){
    const user = await prisma.user.findUnique({
        where: {email}
    })
    if (!user){
        throw new Error('Invalid email or password')
    } const isValid = await bcrypt.compare(password, user.password)
    if (!isValid){
        throw new Error('Invalid email or password')
    }
    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role
    
    }) 
return token
}}