import { Router } from "express";
import { claimController } from "./claim.controller.ts";

const ClaimRouter = Router();

ClaimRouter.patch("/:id", claimController.updateClaimStatus);
ClaimRouter.post("/", claimController.createClaim);
ClaimRouter.get("/", claimController.getClaims);

export default ClaimRouter;
