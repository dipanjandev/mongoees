import { Router } from "express";
import { ItemController } from "./item.controller.ts";

const ItemRouter = Router();

ItemRouter.post("/", ItemController.createItem);

export default ItemRouter;
