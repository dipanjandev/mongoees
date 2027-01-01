import { Router } from "express";
import { ItemController } from "./item.controller.ts";

const ItemRouter = Router();

ItemRouter.get("/:id", ItemController.getItem);
ItemRouter.patch("/:id", ItemController.updateItem);
ItemRouter.delete("/:id", ItemController.deleteItem);

ItemRouter.post("/", ItemController.createItem);
ItemRouter.get("/", ItemController.getItems);

export default ItemRouter;
