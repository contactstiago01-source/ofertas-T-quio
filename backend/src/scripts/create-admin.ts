import "dotenv/config";
import {PrismaClient,UserRole}from"@prisma/client";import{z}from"zod";import{hashPassword}from"../security/password.js";
const parsed=z.object({ADMIN_EMAIL:z.string().email(),ADMIN_PASSWORD:z.string().min(14).max(200)}).safeParse(process.env);
if(!parsed.success)throw new Error("Defina ADMIN_EMAIL e ADMIN_PASSWORD (mínimo de 14 caracteres) no ambiente.");
const prisma=new PrismaClient();
try{
 const email=parsed.data.ADMIN_EMAIL.toLowerCase().trim();
 const existing=await prisma.user.findUnique({where:{email}});
 if(existing){console.log("A conta administrativa já existe; nenhuma alteração foi feita.");}
 else{await prisma.user.create({data:{email,passwordHash:await hashPassword(parsed.data.ADMIN_PASSWORD),role:UserRole.ADMIN}});console.log("Administrador criado com sucesso.");}
}finally{await prisma.$disconnect();}
