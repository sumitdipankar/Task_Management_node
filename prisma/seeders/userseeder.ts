import bcrypt from 'bcrypt'

export const userseeder = async () => [
    {
        name : "SuperAdmin",
        email: "admin@gmail.com",
        password: await bcrypt.hash("123456", 10),
        profile:"image",
        status:true
    }
]