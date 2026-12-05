import express from "express";
import { updatePreferences, rateMessage } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect);

router.put("/preferences", updatePreferences);
router.patch("/messages/:id/rate", rateMessage);

export default router;