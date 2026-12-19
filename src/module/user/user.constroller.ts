import {Request, Response } from "express"
import { AppError } from "../../lib/utils/AppError"
import { userService } from "./user.service"

const updateInfo = async (req: Request, res: Response) => {
    const  userId  = req.userId!
    const updateData = req.body

    try {
        const updatedUser = await userService.updateInfo(userId, updateData)
        res.json(updatedUser)
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ message: error.message })
        } else {
            res.status(500).json({ message: 'Internal server error' })
        }
    }
}

const myProfile = async (req: Request, res: Response) => {
    const userId = req.userId!
    try {
        const user = await userService.myProfile(userId)
        res.json(user)
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ message: error.message })
        } else {
            res.status(500).json({ message: 'Internal server error' })
        }
    }
}

export const userController = {
     updateInfo,
     myProfile
}