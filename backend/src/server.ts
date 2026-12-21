import Fastify from "fastify";
import cors from "@fastify/cors";
import { PrismaClient, ProductStatus, ApprovalStatus, CampaignStatus } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const app = Fastify({ logger: true });
const allowedOrigins = (process.env.FRONTEND_ORIGIN ?? "http://localhost:5173").split(",").map((v) => v.trim());

await app.register(cors, {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origem não permitida pelo CORS"), false);
  }
});

app.get("/health", async (_request, reply) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: "ok", database: "connected", service: "ofertas-toquio-api" };
  } catch {
    return reply.code(503).send({ status: "degraded", database: "unavailable", service: "ofertas-toquio-api" });
  }
});

app.get("/api/products", async () => ({
  items: await prisma.product.findMany({ orderBy: { createdAt: "desc" } })
}));

const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(80),
  score: z.number().int().min(0).max(100).default(0),
  sourceUrl: z.string().url().optional(),
  affiliateUrl: z.string().url().optional(),
  notes: z.string().max(2000).optional()
});

app.post("/api/products", async (request, reply) => {
  const parsed = productSchema.safeParse(request.body);
  if (!parsed.success) return reply.code(400).send({ error: "Dados inválidos", details: parsed.error.flatten() });
  const item = await prisma.product.create({ data: { ...parsed.data, status: ProductStatus.DISCOVERED } });
  return reply.code(201).send(item);
});

app.get("/api/campaigns", async () => ({
  items: await prisma.campaign.findMany({
    include: { product: true, approvals: true },
    orderBy: { createdAt: "desc" }
  })
}));

const approvalSchema = z.object({
  decision: z.enum(["APPROVED", "REJECTED"]),
  comment: z.string().trim().max(500).optional(),
  decisionBy: z.string().trim().min(2).max(120).optional()
});

app.post<{ Params: { id: string } }>("/api/campaigns/:id/approval", async (request, reply) => {
  const parsed = approvalSchema.safeParse(request.body);
  if (!parsed.success) return reply.code(400).send({ error: "Decisão inválida", details: parsed.error.flatten() });
  const campaign = await prisma.campaign.findUnique({ where: { id: request.params.id } });
  if (!campaign) return reply.code(404).send({ error: "Campanha não encontrada" });
  if (campaign.status === CampaignStatus.PUBLISHED) return reply.code(409).send({ error: "Campanha já publicada não pode ser alterada" });

  const status = parsed.data.decision === "APPROVED" ? ApprovalStatus.APPROVED : ApprovalStatus.REJECTED;
  const approval = await prisma.$transaction(async (tx) => {
    const record = await tx.approval.create({
      data: { campaignId: campaign.id, status, comment: parsed.data.comment, decisionBy: parsed.data.decisionBy, decidedAt: new Date() }
    });
    await tx.campaign.update({
      where: { id: campaign.id },
      data: { status: parsed.data.decision === "APPROVED" ? CampaignStatus.APPROVED : CampaignStatus.DRAFT }
    });
    return record;
  });
  return reply.code(201).send({ message: "Decisão registrada; publicação automática permanece desativada.", approval });
});

app.addHook("onClose", async () => { await prisma.$disconnect(); });
const port = Number(process.env.PORT ?? 3333);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT inválida");
await app.listen({ port, host: "0.0.0.0" });
