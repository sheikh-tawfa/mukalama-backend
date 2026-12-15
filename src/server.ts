import app from "./app";
import { prisma } from "./lib/prisma";

const bootstrap = async () => {
    try {

        // await prisma.user.create({
        //     data: {
        //         "email": "guest@example.com",
        //         "name": "Guest User",
        //         "nativeLang": "Bengali",
        //         "learningLang": "English"
        //     }
        // })

        console.log("Database seeded successfully");

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on http://localhost:${process.env.PORT}`);
        });

    } catch (error) {
        console.log(error);
    }
}

bootstrap()