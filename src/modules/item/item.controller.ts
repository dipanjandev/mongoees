import type { Request, Response } from "express";
import { ItemService } from "./item.service.ts";

const createItem = async (req: Request, res: Response) => {
  const data = req.body;
  const response = await ItemService.createItem(data);
  res.send(response);
};

const getItems = async (req: Request, res: Response) => {
  const query = req.query;
  const data = await ItemService.getitems(query);
  res.send({ message: "Item Retrived", data });
};

const getItem = async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = await ItemService.getItem(id as string);
  res.send({ message: "Item Retrived", data });
};

const updateItem = async (req: Request, res: Response) => {
  const key = req.get("x-manager-key");
  if (!key) throw new Error("Please provide a valid manage key");
  const data = await ItemService.updateItem(
    req.params.id as string,
    req.body,
    key,
  );
  res.send({ message: "Item Updated", data });
};

const deleteItem = async (req: Request, res: Response) => {
  const data = await ItemService.deleteItem(req.params.id as string);
  res.send({ message: "item deleted", data });
};

export const ItemController = {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
};
