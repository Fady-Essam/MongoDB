import { MongoClient } from "mongodb";
import { DB_URI } from "../../config/config.service.js";

const client = new MongoClient(DB_URI);

export const connectDB = async () => {
  try {
    await client.connect();
    console.log("DB connected successfully! ✨");
  } catch (error) {
    console.log("Failed to connect DB " + error);
  }
};
export const db = client.db("BlogApp");
