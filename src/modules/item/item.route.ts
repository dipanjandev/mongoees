import { Router } from "express";
import { ItemController } from "./item.controller.ts";

const ItemRouter = Router();

ItemRouter.get("/:id", ItemController.getItem);
ItemRouter.post("/", ItemController.createItem);
ItemRouter.get("/", ItemController.getItems);

export default ItemRouter;
