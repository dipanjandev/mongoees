import { model, Schema, type InferSchemaType } from "mongoose";
import { randomBytes } from "node:crypto";

const itemSchema = new Schema(
  {
    type: {
      type: String,
      required: [true, "Item Type is Required!"],
      enum: { values: ["lost", "found"], message: "{VALUE} is not valid" },
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: [3, "Minimum Three Later Required in title."],
      maxlength: [100, "Maximum 100 word in this title."],
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    category: {
      type: String,
      enum: ["id-card", "electronics", "book", "key", "bag", "wallet", "other"],
      default: "other",
      index: true,
    },
    location: {
      type: String,
      trim: true,
      required: true,
    },
    date: {
      type: Date,
      validate: {
        validator: (value: Date) => value.getTime() <= Date.now(),
        message: "Invalid Date",
      },
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "returned"],
      default: "open",
    },
    managekey: {
      type: String,
      default: () => randomBytes(16).toString("hex"),
      unique: true,
      immutable: true,
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

export type ItemType = InferSchemaType<typeof itemSchema>;
const ItemModel = model("items", itemSchema);

export default ItemModel;
