import { UserModel } from "../../DB/models/user.model.js";

export const signup = async (inputs) => {
  const { email } = inputs;
  const checkEmailExist = await UserModel.findOne({ email });
  if (checkEmailExist)
    throw new Error("Email is exists!", { cause: { status: 409 } });
  const result = await UserModel.insertOne(inputs);
  return result;
};

export const login = async (inputs) => {
  const { email, password } = inputs;
  const user = await UserModel.findOne({ email, password });
  if (!user)
    throw new Error("Invalid login credentials", { cause: { status: 404 } });
  return user;
};
