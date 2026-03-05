import { ObjectId } from "mongodb";
import { UserModel } from "../../DB/models/index.js";

export const allUsers = async () => {
  const user = await UserModel.find(
    {},
    { projection: { email: 1, fullName: 1 } },
  ).toArray();
  if (!user) throw new Error("Not Found!", { cause: { status: 404 } });
  return user;
};

export const profile = async (id) => {
  const user = await UserModel.findOne({
    _id: ObjectId.createFromHexString(id),
  });
  if (!user) throw new Error("Invalid account!", { cause: { status: 404 } });
  return user;
};

export const updateUser = async (id, inputs) => {
  const user = await UserModel.updateOne(
    {
      _id: ObjectId.createFromHexString(id),
    },
    { $set: inputs },
  );
  if (!user.matchedCount)
    throw new Error("Invalid account!", { cause: { status: 404 } });
  return user;
};
export const deleteUser = async (id) => {
  const result = await UserModel.deleteOne({
    _id: ObjectId.createFromHexString(id),
  });
  if (!result.matchedCount)
    throw new Error("Invalid account!", { cause: { status: 404 } });
  return result;
};
