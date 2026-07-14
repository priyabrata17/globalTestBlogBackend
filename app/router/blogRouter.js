const express = require("express");
const router = express.Router();
const wrapAsync = require("../helper/wrapAsync");
const blogController = require("../controller/blogController");
const authCheck = require("../middleware/authCheck");
const roleCheck = require("../middleware/roleChecker");

router.post("/create/blog", authCheck,roleCheck("ADMIN", "WRITTER"), wrapAsync(blogController.createBlog));
router.get("/all-blogs", wrapAsync(blogController.allBlogs));
router.get("/blog/:blogId", wrapAsync(blogController.singleBlog));
router.patch(
  "/update/blog/:blogId",
  authCheck,
  roleCheck("ADMIN", "WRITTER"),
  wrapAsync(blogController.editBlog),
);
router.delete(
  "/delete/blog/:blogId",
  authCheck,
  roleCheck("ADMIN", "WRITTER"),
  wrapAsync(blogController.deletePost),
);

module.exports = router;
