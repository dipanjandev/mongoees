import type { Request, Response } from "express";
import { ItemService } from "./item.service.ts";

const createItem = async (req: Request, res: Response) => {
  const data = req.body;
  const response = await ItemService.createItem(data);
  res.send(response);
};

const getItems = async (req: Request, res: Response) => {
  try {
    const query = req.query;
    const data = await ItemService.getitems(query);
    res.send({ message: "Item Retrived", data });
  } catch (error) {
    res.send({ message: "someting went wrong" });
  }
};

const getItem = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const data = await ItemService.getItem(id as string);
    res.send({ message: "Item Retrived", data });
  } catch (error) {
    res.send({ message: "someting went wrong" });
  }
};

export const ItemController = {
  createItem,
  getItems,
  getItem,
};
