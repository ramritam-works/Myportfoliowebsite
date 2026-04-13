// STEP 2 PREP: Import the tools we installed
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Allows us to use the .env file

// STEP 2: Initialize the Express app
const app = express();
app.use(cors()); // Lets your frontend talk to your backend
app.use(express.json()); // Lets your server understand JSON data

// STEP 3: Connect to MongoDB
// We use process.env.MONGO_URI to hide your real database password
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch((error) => console.error('Database connection failed:', error));

// STEP 4: Define the Schema
const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [String], // Array of strings
  githubLink: String
});

// Turn that schema into a usable Model
const Project = mongoose.model('Project', projectSchema);

// STEP 5: Build the Endpoint
// When a GET request hits '/api/projects', do the following:
app.get('/api/projects', async (req, res) => {
  try {
    // Find all projects in the database
    const allProjects = await Project.find(); 
    // Send them back to the frontend as JSON
    res.json(allProjects); 
  } catch (error) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

// STEP 2 CONCLUSION: Tell the server to start listening
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});