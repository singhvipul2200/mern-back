const express = require("express");
const router = express.Router();

const UserController =
    require("../Controllers/UserController");

const {
    createUserSchema,
} = require("../Validations/user.validation");

const {
    validateRequest,
} = require("../Middlewares/validate");

router.get(
    "/",
    UserController.getUsers
);

router.post(
    "/",
    validateRequest(createUserSchema),
    UserController.createUser
);

module.exports = router;