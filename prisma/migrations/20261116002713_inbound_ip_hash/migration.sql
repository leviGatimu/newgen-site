-- AlterTable
ALTER TABLE "applications" ADD COLUMN     "ipHash" TEXT;

-- AlterTable
ALTER TABLE "contact_messages" ADD COLUMN     "ipHash" TEXT;

-- CreateIndex
CREATE INDEX "applications_ipHash_createdAt_idx" ON "applications"("ipHash", "createdAt");

-- CreateIndex
CREATE INDEX "contact_messages_ipHash_createdAt_idx" ON "contact_messages"("ipHash", "createdAt");
