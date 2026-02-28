const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/auth");

/* Create Profile */
router.post(
  "/profile",
  authMiddleware,
  userController.createProfile
);

/* Get Profile by userId */
router.get(
  "/:userId",
  authMiddleware,
  userController.getProfile
);

/* Update Profile */
router.put(
  "/profile",
  authMiddleware,
  userController.updateProfile
);

/* Delete Profile */
router.delete(
  "/profile",
  authMiddleware,
  userController.deleteProfile
);

module.exports = router;