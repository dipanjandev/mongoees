import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import ItemRouter from "./modules/item/item.route.ts";
import mongoose from "mongoose";
import ClaimRouter from "./modules/Claim/claim.route.ts";

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Other Routes
app.use("/api/item", ItemRouter);
app.use("/api/claim", ClaimRouter);

app.get("/", (req, res) => {
  res.send("Hello World");
});

// এখানে এরর হ্যান্ডেল করা হল। কারণ এটা না থাকলে আমরা এরর গুলো অগোছালো ভাবে পাই। এরর গোছানো অবস্থায় পাওয়ার জন্য আমরা এখানে এই এররটি লিখেছি।
const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || "internal server error";
  let error = err;

  // এখানে ম্যাপ করে শুধু স্পেসিফিক ফিল্ডের এরর গুলো দেখানো হল।
  if (err instanceof mongoose.Error.ValidationError) {
    error = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }

  if (err instanceof mongoose.Error.CastError) {
    message: `Invalid ${err.path}: ${err.value}`;
  }

  res.status(status).send({
    message,
    error,
  });
};

app.use(errorHandler);

export default app;
