require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/gec-alumni";


const users = [
  // ADMIN
  {
     firstName: "Admin",
      lastName: "GEC",
       email: "admin@gecpatan.ac.in",
        password: "admin123",
         role: "admin",
          isApproved: true,
           isActive: true,
            branch: "Computer Engineering", 
            batch: "2005-2009", 
          },
  {
    firstName: "Rahul",
    lastName: "Patel",
    email: "alumni@gecpatan.ac.in",
    password: "alumni123",
    role: "alumni",
    isApproved: true,
    isActive: true,
    currentCompany: "Google",
    currentPosition: "Software Engineer",
    location: "Bangalore",

    achievements: [
      { title: "Google Selection", description: "Selected at Google", year: "2024" }
    ]
  },

  {
    firstName: "Neha",
    lastName: "Shah",
    email: "neha@gecpatan.ac.in",
    password: "alumni123",
    role: "alumni",
    isApproved: true,
    isActive: true,
    currentCompany: "Microsoft",
    currentPosition: "Engineer",
    location: "Hyderabad",

    achievements: [
      { title: "Hackathon Winner", description: "Won Microsoft Hackathon", year: "2023" }
    ]
  },

  {
    firstName: "Priya",
    lastName: "Shah",
    email: "priya@gecpatan.ac.in",
    password: "alumni123",
    role: "alumni",
    isApproved: true,
    isActive: true,
    currentCompany: "TCS",
    achievements: []
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await User.deleteMany();

  await User.create(users);

  console.log("✅ Seed done");
  process.exit();
}

seed();