import type { Request, Response } from "express";
import { ItemService } from "./item.service.ts";

const createItem = async (req: Request, res: Response) => {
  const data = req.body;
  const response = await ItemService.createItem(data);
  res.send(response);
};

export const ItemController = {
  createItem,
};
