import { Router } from "express";
import { allUsers, deleteUser, profile, updateUser } from "./user.service.js";
const router = Router();

router.get("/", async (req, res, next) => {
  const result = await allUsers();
  return res.status(200).json({ message: "All Users", result });
});

router.get("/:userId", async (req, res, next) => {
  const result = await profile(req.params.userId);
  return res.status(200).json({ message: "Profile", result });
});
router.patch("/:userId", async (req, res, next) => {
  const result = await updateUser(req.params.userId, req.body);
  console.log(req.params.userId);
  return res.status(200).json({ message: "Update User", result });
});
router.delete("/:userId", async (req, res, next) => {
  const result = await deleteUser(req.params.userId);
  return res.status(200).json({ message: "Delete User", result });
});
export default router;
