import ItemModel, { type ItemType } from "./item.model.ts";

// এখানে payload এর জায়গায় আমরা চাইলে যেকোন নাম বসাতে পারি।
const createItem = async (payload: ItemType) => {
  const item = await ItemModel.create(payload);
  const { managekey, ...data } = item.toObject();
  return { managekey, data };
};

const getitems = async (query: Record<string, any>) => {
  const filter: Record<string, any> = {};
  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  const items = await ItemModel.find(filter).sort({ date: "ascending" });
  return items;
};

const getItem = async (id: string) => {
  const item = await ItemModel.findById(id);
  return item;
};

export const ItemService = {
  createItem,
  getitems,
  getItem,
};
