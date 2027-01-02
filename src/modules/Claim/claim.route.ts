import { Router } from "express";
import { claimController } from "./claim.controller.ts";

const ClaimRouter = Router();

ClaimRouter.post("/", claimController.createClaim);
ClaimRouter.get("/", claimController.getClaims);

export default ClaimRouter;
