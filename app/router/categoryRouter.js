const express = require("express");
const router = express.Router();
const authCheck = require("../middleware/authCheck");
const categoryController = require("../controller/categoryController");
const wrapAsync = require("../helper/wrapAsync");
const roleCheck = require("../middleware/roleChecker");

router.post(
  "/create/category",
  authCheck,
  roleCheck("ADMIN"),
  wrapAsync(categoryController.createCategory),
);
router.get("/all-category", wrapAsync(categoryController.viewCategory));
router.patch(
  "/update/category/:categoryId",
  authCheck,
  roleCheck("ADMIN"),
  wrapAsync(categoryController.updateCategory),
);
router.delete(
  "/delete/category/:categoryId",
  authCheck,
  roleCheck("ADMIN"),
  wrapAsync(categoryController.deleteCategory),
);

module.exports = router;
