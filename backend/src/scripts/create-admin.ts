import "dotenv/config";
import {PrismaClient,UserRole}from"@prisma/client";import{z}from"zod";import{hashPassword}from"../security/password.js";
const parsed=z.object({ADMIN_EMAIL:z.string().email(),ADMIN_PASSWORD:z.string().min(14).max(200)}).safeParse(process.env);
if(!parsed.success)throw new Error("Defina ADMIN_EMAIL e ADMIN_PASSWORD (mínimo de 14 caracteres) no ambiente.");
const prisma=new PrismaClient();
try{const email=parsed.data.ADMIN_EMAIL.toLowerCase().trim();if(await prisma.user.findUnique({where:{email}}))throw new Error("Este administrador já existe; não foi alterado.");await prisma.user.create({data:{email,passwordHash:await hashPassword(parsed.data.ADMIN_PASSWORD),role:UserRole.ADMIN}});console.log("Administrador criado. Remova ADMIN_PASSWORD do ambiente após o bootstrap.");}finally{await prisma.$disconnect();}
