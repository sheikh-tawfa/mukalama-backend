import { prisma } from "../../lib/prisma"
import { AppError } from "../../lib/utils/AppError"

interface UserInfo {
    name: string
    phone: string
    nativeLang: string
    learningLang: string
}

const updateInfo = async (userId: string, updateData: Partial<UserInfo>): Promise<UserInfo> => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
    })

    if (!user) {
        throw new AppError(404, 'User not found')
    }

    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: updateData
    })

    return updatedUser
}


const myProfile = async (userId: string) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
    })

    if (!user) {
        throw new AppError(404, 'User not found')
    }

    return user
}

export const userService = {
    updateInfo,
    myProfile
}