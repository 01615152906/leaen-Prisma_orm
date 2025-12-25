import { prisma } from "./lib/prisma";


async function run() {
    // const createUser = await prisma.user.create({
    //     data:{
    //        name: "Jhonkar Mahbub" ,
    //        email: "jkr@next.come"
    //     }
    // })


    // console.log("Crreated user :", createUser);
   
    

    // create post for user id = 1

    // const createPost = await prisma.post.create({
    //     data: {
    //         title: "this is title",
    //         content: "This is a big content" ,
    //     authorId: 1
    //     }
    // })

    // console.log("Created post: ", createPost)


    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: "Web dev at PH",
    //         userId: 1
    //     }
    // })

    // console.log("cretedProfile", createdProfile)

    // const users = await prisma.user.findMany({
    //     // include :{
    //     //     posts: true,
    //     //     profile: true
    //     // }
    //     select: {
    //         posts: true,
    //         profile: true
    //     }
    // });
    // console.dir( users, {depth: Infinity})


    // const updateUser = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         bio: "web developer & mentor",
    //         dateOfBirth: "2025-12-25T08:34:10.892Z"
    //     },
    //     select: {
    //         id: true,
    //         bio: true,
    //         user: {
    //             select: {
    //                 name: true,
    //                 email: true
    //             }
    //         }
    //     }
    // })

    // console.log("updated user : ", updateUser)


// delete user
// const deleteUser = await prisma.user.delete({
//     where: {
//         id: 2
//     }
// })
// console.log(deleteUser)
// get user data by id

// const getUserDataById = await  prisma.user.findUnique({
//     where: {
//         id: 2
//     },
//     include: {
//         posts: true,
//         profile: true
//     }
// })

// console.log(getUserDataById)


const upsertUser = await prisma.user.upsert({
    where: {
        email: "jkr@ph.com"

    },
    update: {
        name: "jhankar Mahbub 2"
    },
create: {
    name: "jhankar Mahbub 3",
    email: "jkr@ph.com"
}
})
console.log(upsertUser)
}
run()