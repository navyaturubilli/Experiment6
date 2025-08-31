// server.js

const express = require('express');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// File upload handling
const upload = multer({ dest: 'uploads/' });

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit', upload.single('profilePic'), (req, res) => {
  const formData = req.body;
  const fileData = req.file;

  console.log("📥 Form Submission Received:");
  console.log("Text Data:", formData);
  console.log("Uploaded File:", fileData ? fileData.originalname : "No file uploaded");

  res.send("✅ Registration successful! Check the server console for submitted data.");
});

app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
