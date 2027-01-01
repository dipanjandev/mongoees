import ItemModel, { type ItemType } from "./item.model.ts";

// এখানে payload এর জায়গায় আমরা চাইলে যেকোন নাম বসাতে পারি।
const createItem = async (payload: ItemType) => {
  const item = await ItemModel.create(payload);
  const { managekey, ...data } = item.toObject();
  return { managekey, data };
};

export const ItemService = {
  createItem,
};
