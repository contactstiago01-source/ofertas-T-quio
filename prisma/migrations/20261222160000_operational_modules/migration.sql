ALTER TABLE "Sale" ADD COLUMN "platformName" TEXT;
CREATE UNIQUE INDEX "Sale_platformOrderId_key" ON "Sale"("platformOrderId");
CREATE TABLE "SocialAccount" ("id" TEXT NOT NULL,"provider" TEXT NOT NULL,"accountName" TEXT NOT NULL,"accountId" TEXT,"profileUrl" TEXT,"enabled" BOOLEAN NOT NULL DEFAULT false,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,CONSTRAINT "SocialAccount_pkey" PRIMARY KEY ("id"));
CREATE INDEX "SocialAccount_provider_enabled_idx" ON "SocialAccount"("provider","enabled");
CREATE TABLE "AppSetting" ("key" TEXT NOT NULL,"value" JSONB NOT NULL,"updatedAt" TIMESTAMP(3) NOT NULL,CONSTRAINT "AppSetting_pkey" PRIMARY KEY ("key"));
