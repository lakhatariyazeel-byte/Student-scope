require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const connectDB = require("../config/db");

const seedUsers = async () => {
    try {
        await connectDB();

        const users = [
            {
                _id: new mongoose.Types.ObjectId(
                    "676a10000000000000000001"
                ),
                name: "Rahul Patel",
                email: "rahul@gmail.com",
                password: "Rahul@123",
                mobile: "9876543210",
                role: "user",
                status: "active",
                createdAt: new Date("2026-12-25T10:00:00.000Z")
            },
            {
                _id: new mongoose.Types.ObjectId(
                    "676a10000000000000000002"
                ),
                name: "Super Admin",
                email: "admin@gmail.com",
                password: "Admin@123",
                role: "superadmin",
                status: "active"
            }
        ];

        for (const user of users) {
            const hashedPassword = await bcrypt.hash(user.password, 10);

            await User.findOneAndUpdate(
                { email: user.email },
                {
                    $setOnInsert: {
                        ...user,
                        password: hashedPassword
                    }
                },
                {
                    upsert: true,
                    new: true,
                    setDefaultsOnInsert: true
                }
            );

            console.log(`${user.role} created/checked successfully`);
        }

        console.log("Users Seeder Completed Successfully");

        process.exit(0);

    } catch (error) {
        console.log("Seeder Error:", error);
        process.exit(1);
    }
};

seedUsers();