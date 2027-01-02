import mongoose from "mongoose";
import app from "./app.ts";
import env from "./config/env.ts";

async function server() {
  try {
    await mongoose.connect(env.databaseUri as string);
    mongoose.set("transactionAsyncLocalStorage", true);

    console.log("Database Connected");

    app.listen(env.port, () => {
      console.log(`Server is listening port ${env.port}`);
    });
  } catch (error) {
    await mongoose.connection.close();
    console.log("something went wrong", error);
  }
}

server();
