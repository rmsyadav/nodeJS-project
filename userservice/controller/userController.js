const { Router } = require('express');
const { loginUser, registerUser } = require('../service/userService');

const userRouter = Router();


userRouter.post('/create', registerUser);

userRouter.get('/login', loginUser);

module.exports = userRouter;