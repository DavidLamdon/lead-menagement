import { Router } from "express";
import { query, body, param } from "express-validator";
import { leadController } from "../controllers/lead.controller";
import { checkProvidedParamsMiddleware } from "../middlewares/checkProvidedParams.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get(
  "/",
  [
    query("status").optional().isIn(["new", "qualified", "fraud"]),
    query("source").optional().isIn(["facebook", "google", "organic"]),
  ],
  checkProvidedParamsMiddleware,
  authMiddleware,
  leadController.getLeads,
);

router.post(
  "/",
  [
    body("firstName").notEmpty(),
    body("lastName").notEmpty(),
    body("email").isEmail(),
    body("phone").notEmpty(),
    body("source").isIn(["facebook", "google", "organic"]),
  ],
  checkProvidedParamsMiddleware,
  authMiddleware,
  leadController.createLead,
);

router.patch(
  "/:id",
  [param("id").isUUID(), body("status").isIn(["new", "qualified", "fraud"])],
  checkProvidedParamsMiddleware,
  authMiddleware,
  leadController.updateLead,
);

router.delete(
  "/:id",
  [param("id").isUUID()],
  checkProvidedParamsMiddleware,
  authMiddleware,
  leadController.deleteLead,
);

export default router;
