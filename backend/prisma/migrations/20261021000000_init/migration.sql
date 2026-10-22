-- CreateEnum
CREATE TYPE "Role" AS ENUM ('FARMER', 'GLEANER', 'ADMIN');

-- CreateEnum
CREATE TYPE "HarvestStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'FULL', 'CLOSED');

-- CreateEnum
CREATE TYPE "QuantityUnit" AS ENUM ('KG', 'TONNE', 'CRATE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'GLEANER',
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Harvest" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "crop" TEXT NOT NULL,
    "description" TEXT,
    "estimatedQuantity" DOUBLE PRECISION NOT NULL,
    "unit" "QuantityUnit" NOT NULL DEFAULT 'KG',
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "address" TEXT,
    "city" TEXT NOT NULL,
    "availableFrom" TIMESTAMP(3) NOT NULL,
    "availableUntil" TIMESTAMP(3) NOT NULL,
    "maxGleaners" INTEGER NOT NULL DEFAULT 10,
    "accessConditions" TEXT,
    "status" "HarvestStatus" NOT NULL DEFAULT 'DRAFT',
    "farmerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Harvest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Harvest_status_idx" ON "Harvest"("status");

-- CreateIndex
CREATE INDEX "Harvest_farmerId_idx" ON "Harvest"("farmerId");

-- AddForeignKey
ALTER TABLE "Harvest" ADD CONSTRAINT "Harvest_farmerId_fkey" FOREIGN KEY ("farmerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
