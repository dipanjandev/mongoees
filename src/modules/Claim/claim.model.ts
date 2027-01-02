import { model, Schema, type InferSchemaType } from "mongoose";

const claimSchema = new Schema(
  {
    item: { type: Schema.Types.ObjectId, ref: "Item", required: true },
    message: {
      type: String,
      trim: true,
      required: true,
      minlength: 10,
      maxlength: 300,
    },
    contact: {
      type: String,
      trim: true,
      required: true,
      match: [/^(?:\+?88)?01[3-9]\d{8}$/, "Please enter a valid mobile number"],
      select: false,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export type ClaimType = InferSchemaType<typeof claimSchema>;
const claimModel = model("Claim", claimSchema);
export default claimModel;
