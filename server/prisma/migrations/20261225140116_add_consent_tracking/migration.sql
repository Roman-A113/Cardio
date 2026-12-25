-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "consent_given_at" TIMESTAMP(3),
ADD COLUMN     "consent_version" VARCHAR(32);

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "consent_given_at" TIMESTAMP(3),
ADD COLUMN     "consent_version" VARCHAR(32);
