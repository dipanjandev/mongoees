import ItemModel from "../item/item.model.ts";
import claimModel, { type ClaimType } from "./claim.model.ts";

const createClaim = async (itemId: string, { message, contact }: ClaimType) => {
  const data = await claimModel.create({ item: itemId, message, contact });
  return data;
};

const getClaims = async (query: Record<string, any>, key: string) => {
  const itemId = query.item;
  const isValidUser = await ItemModel.exists({ _id: itemId, managekey: key });
  if (!isValidUser) throw new Error("Invalid Request");

  const data = await claimModel
    .find({ item: itemId })
    .populate({ path: "item", select: "type title category status" });
  return data;
};

export const ClaimService = {
  createClaim,
  getClaims,
};
