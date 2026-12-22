import "dotenv/config";
import { PrismaClient, UserRole } from "@prisma/client";
import { z } from "zod";
import { hashPassword } from "../security/password.js";

const parsed = z.object({
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(14).max(200),
}).safeParse(process.env);

if (!parsed.success) {
  throw new Error("Defina ADMIN_EMAIL válido e ADMIN_PASSWORD com no mínimo 14 caracteres no ambiente.");
}

const prisma = new PrismaClient();

try {
  const email = parsed.data.ADMIN_EMAIL.toLowerCase().trim();
  const passwordHash = await hashPassword(parsed.data.ADMIN_PASSWORD);
  const admins = await prisma.user.findMany({
    where: { role: UserRole.ADMIN },
    select: { id: true, email: true },
  });

  if (admins.length > 1) {
    throw new Error("Mais de um administrador encontrado. Atualização automática cancelada por segurança.");
  }

  if (admins.length === 0) {
    await prisma.user.create({
      data: { email, passwordHash, role: UserRole.ADMIN, active: true },
    });
    console.log("Administrador criado com o e-mail configurado no Render.");
  } else {
    const admin = admins[0];
    await prisma.$transaction([
      prisma.user.update({
        where: { id: admin.id },
        data: { email, passwordHash, active: true },
      }),
      prisma.session.deleteMany({ where: { userId: admin.id } }),
    ]);
    console.log("Administrador atualizado; e-mail e senha sincronizados com o Render. Sessões antigas encerradas.");
  }
} finally {
  await prisma.$disconnect();
}
