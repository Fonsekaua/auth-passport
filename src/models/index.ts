import type { Prisma } from "../generated/prisma/browser.js";
import { prisma } from "../libs/prisma.js"

const findUserByUnique = async (email: string, password: string) => {
    if(!email || !password) throw new Error("Email and password are required");
     const user = await prisma.user.findUnique({
        where: {
            email,
        },
        select: {
            id: true,
            name: true,
            password: true
        }
    })
    if(password === user?.password)
    return user;

}
const createUser = async (data: Prisma.UserCreateInput) => {
    const {name,email,password} = data;
    if(!name || !email || !password) throw new Error("Name, email and password are required");
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password
        }
    })

    return user;
}

const findUsers = async () => {
    const users = await prisma.user.findMany();
    return users;
}


export { findUserByUnique, createUser, findUsers };