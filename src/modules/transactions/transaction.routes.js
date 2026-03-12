const router = require("express").Router()

const controller = require("./transaction.controller")
const auth = require("../../middlewares/auth.middleware")
const role = require("../../middlewares/role.middleware")

router.post("/", auth, controller.create)

router.get("/", auth, controller.list)

router.get("/:id", auth, controller.details)

router.post("/:id/refund", auth, role("ADMIN", "FINANCE"), controller.refund)

module.exports = router