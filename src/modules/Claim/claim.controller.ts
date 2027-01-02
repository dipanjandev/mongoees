import type { Request, Response } from "express";
import { ClaimService } from "./claim.service.ts";

const createClaim = async (req: Request, res: Response) => {
  const { itemId, ...payload } = req.body;
  const data = await ClaimService.createClaim(itemId, payload);
  res.send({ message: "claim created", data });
};

const getClaims = async (req: Request, res: Response) => {
  const query = req.query;
  const key = req.get("x-manage-key");
  const data = await ClaimService.getClaims(query, key as string);
  res.send({ message: "All Claim", data });
};

export const claimController = {
  createClaim,
  getClaims,
};
