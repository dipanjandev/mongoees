import claimModel, { type ClaimType } from "./claim.model.ts";

const createClaim = async (itemId: string, { message, contact }: ClaimType) => {
  const data = await claimModel.create({ item: itemId, message, contact });
  return data;
};

export const ClaimService = {
  createClaim,
};
