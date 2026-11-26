const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/studentDocumentDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Student Schema
const StudentSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  documents: [{
    filename: String,
    filepath: String,
    uploadDate: { type: Date, default: Date.now },
    fileType: String,
    fileSize: Number
  }]
});

const Student = mongoose.model('Student', StudentSchema);

// File Upload Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);

  }
});
const upload = multer({ storage: storage });

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (token == null) return res.sendStatus(401);
  
  jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const student = new Student({
      username,
      password: hashedPassword
    });
    
    await student.save();
    res.status(201).json({ message: 'Student registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const student = await Student.findOne({ username });
    
    if (!student) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const validPassword = await bcrypt.compare(password, student.password);
    
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: student._id }, 
      process.env.JWT_SECRET || 'your_jwt_secret', 
      { expiresIn: '1h' }
    );
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/upload', authenticateToken, upload.single('file'), async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    
    const newDocument = {
      filename: req.file.filename,
      filepath: req.file.path,
      fileType: path.extname(req.file.originalname),
      fileSize: req.file.size
    };
    
    student.documents.push(newDocument);
    await student.save();
    
    res.status(201).json({ message: 'File uploaded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/documents/analyze', authenticateToken, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    
    const fileTypeAnalysis = student.documents.reduce((acc, doc) => {
      acc[doc.fileType] = (acc[doc.fileType] || 0) + 1;
      return acc;
    }, {});
    
    const totalDocuments = student.documents.length;
    const totalSize = student.documents.reduce((sum, doc) => sum + doc.fileSize, 0);
    
    res.json({
      totalDocuments,
      fileTypeAnalysis,
      totalSize,
      documentTypes: Object.keys(fileTypeAnalysis)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

});