import { Router } from "express";
import {
  createUser,
  getUsers,
  deleteUser,
  updateUser,
  specificUser,
} from "../controllers/user.controller.js";
import validate from "../middleware/validate.js";
import { userSchema, userIdSchema } from "../schemas/user.schema.js";

const router = Router();

router.post("/", validate(userSchema), createUser);
router.get("/", getUsers);
router.delete("/:id", validate(userIdSchema, "params"), deleteUser);
router.put(
  "/:id",
  validate(userIdSchema, "params"),
  validate(userSchema),
  updateUser,
);
router.get("/:id", validate(userIdSchema, "params"), specificUser);
export default router;
