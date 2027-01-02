import mongoose from "mongoose";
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

const updateClaimStatus = async (id: string, status: string, key: string) => {
  if (status !== "accepted" && status !== "rejected")
    throw new Error("status must be accepted or rejected");

  let updatedClaim;

  await mongoose.connection.transaction(async () => {
    const claim = await claimModel.findById(id);
    if (!claim) throw new Error("claim not found");

    if (claim.status !== "pending") throw new Error("claim not found");

    const isValidUser = await ItemModel.exists({
      _id: claim.item,
      managekey: key,
    });
    if (!isValidUser) throw new Error("Invalid Request");

    if (status == "rejected") {
      claim.status = "rejected";
      await claim.save();
      updatedClaim = claim;
      return;
    }

    const item = await ItemModel.findOneAndUpdate(
      {
        _id: claim.item,
        status: "open",
      },
      { status: "returned" },
    );
    if (!item) throw new Error("Item not found or already returned");

    claim.status = "accepted";
    await claim.save();

    await claimModel.updateMany(
      {
        item: claim.item,
        status: "pending",
      },
      { status: "rejected" },
    );

    updatedClaim = claim;
    return;
  });

  return updatedClaim;
};

export const ClaimService = {
  createClaim,
  getClaims,
  updateClaimStatus,
};
