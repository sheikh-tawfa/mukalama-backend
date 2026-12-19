import { Router } from "express";
import { userController } from "./user.constroller";
import { requireAuth } from "../../lib/middleware/requireAuth";

const router = Router()

router.patch('/update', requireAuth, userController.updateInfo)

router.get('/profile', requireAuth, userController.myProfile)

export const userRouter = router