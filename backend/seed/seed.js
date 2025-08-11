require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../modals/User");
const Project = require("../modals/Project");
const Task = require("../modals/Task");
const bcrypt=require('bcrypt');

const seedData = async () => {
  await connectDB();

  try {
    await User.deleteMany();
    await Project.deleteMany();
    await Task.deleteMany();
    

    let hashedPassword = await bcrypt.hash('Test@123', 10);

    const user = await User.create({ email: "test@example.com", password: hashedPassword });

    for (let i = 1; i <= 2; i++) {
      const project = await Project.create({
        title: `Project ${i}`,
        description: `Description for project ${i}`,
        status: "active",
        user: user._id
      });

      for (let j = 1; j <= 3; j++) {
        await Task.create({
          title: `Task ${j} for Project ${i}`,
          description: `Description for task ${j}`,
          status: "todo",
          dueDate: new Date(),
          project: project._id
        });
      }
    }

    console.log("Seed Data Inserted");
    process.exit();
  } catch (err) {
    console.error("Error Seeding Data", err);
    process.exit(1);
  }
};

seedData();
