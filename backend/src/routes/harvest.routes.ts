import { Router } from "express";
import {
  createHarvest,
  deleteHarvest,
  getHarvest,
  listHarvests,
  updateHarvest,
} from "../controllers/harvest.controller";

export const harvestRouter = Router();

harvestRouter.get("/", listHarvests); // ✅ implémenté
harvestRouter.get("/:id", getHarvest); // TODO (GLAN-007)

// TODO: À implémenter par le développeur (GLAN-008 / GLAN-021) — protéger ces routes :
//   harvestRouter.post("/", requireAuth, requireRole("FARMER"), createHarvest);
harvestRouter.post("/", createHarvest); // TODO (GLAN-009)
harvestRouter.patch("/:id", updateHarvest); // TODO (GLAN-014)
harvestRouter.delete("/:id", deleteHarvest); // TODO (GLAN-014)

// TODO: À implémenter par le développeur (GLAN-018) — POST /:id/bookings (réserver une place).
