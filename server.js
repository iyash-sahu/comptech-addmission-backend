const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

dotenv.config();

const Application = require('./models/Application');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
// app.use(cors());
app.use(cors({
  origin: "*",
  methods: ["GET", "POST"]
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve uploaded files statically (optional)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// -----------------------------------------------------
// 🔥 MULTER STORAGE: CREATE FOLDER USING STUDENT NAME
// -----------------------------------------------------
const storage = multer.diskStorage({
destination: function (req, file, cb) {
// making folder name = FirstName_LastName
const first = req.body.first_name || "Unknown";
const last = req.body.last_name || "Student";
const folderName = `${first}_${last}`.replace(/\s+/g, "_");

const uploadPath = path.join(__dirname, "uploads", folderName);

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

cb(null, uploadPath);
},

filename: function (req, file, cb) {
const ext = path.extname(file.originalname);
const fileName = file.fieldname + "-" + Date.now() + ext;
cb(null, fileName);
}
});


// File limits + file type validation
const upload = multer({
storage: storage,
limits: { fileSize: 5 * 1024 * 1024 },
fileFilter: function (req, file, cb) {
if (file.fieldname === 'passport_photo') {
    if (!file.mimetype.startsWith('image/')) {
    return cb(new Error('Passport photo must be an image'));
    }
} else {
    if (!(file.mimetype === 'application/pdf' || file.mimetype.startsWith('image/'))) {
    return cb(new Error('Marksheet must be a PDF or image'));
    }
}
cb(null, true);
}
});


// -----------------------------------------------------
// 🔗 MONGODB CONNECTION
// -----------------------------------------------------
mongoose.connect(process.env.MONGODB_URI, {
useNewUrlParser: true,
useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));


// -----------------------------------------------------
// ROUTE: Serve HTML form (optional)
// -----------------------------------------------------
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'form.html'));
});


// -----------------------------------------------------
// ROUTE: Handle form submission
// -----------------------------------------------------
app.post('/submit-form', upload.fields([
{ name: 'tenth_marksheet', maxCount: 1 },
{ name: 'twelfth_marksheet', maxCount: 1 },
{ name: 'passport_photo', maxCount: 1 }
]), async (req, res) => {

try {
const body = req.body;
const files = req.files || {};

// Required text fields
const requiredTextFields = [
    'first_name','father_name','mother_name','phone',
    'address','district','state','gender','course','language',
    'tenth_percent','twelfth_percent'
];

for (const f of requiredTextFields) {
    if (!body[f]) return res.status(400).send(`${f} is required`);
}

// Required files
if (!files['tenth_marksheet'] || !files['twelfth_marksheet'] || !files['passport_photo']) {
    return res.status(400).send('All required files must be uploaded');
}

// Save into DB
const appDoc = new Application({
    first_name: body.first_name,
    middle_name: body.middle_name || '',
    last_name: body.last_name || '',
    father_name: body.father_name,
    mother_name: body.mother_name,
    phone: body.phone,
    address: body.address,
    district: body.district,
    state: body.state,
    gender: body.gender,
    course: body.course,
    language: body.language,
    tenth_percent: parseFloat(body.tenth_percent),
    twelfth_percent: parseFloat(body.twelfth_percent),
    files: {
    tenth_marksheet: files['tenth_marksheet'][0].path,
    twelfth_marksheet: files['twelfth_marksheet'][0].path,
    passport_photo: files['passport_photo'][0].path
    }
});

await appDoc.save();

// Success HTML
return res.send(`
    <!doctype html>
    <html>
    <head>
    <meta charset="utf-8" />
    <title>Application Received</title>
    <style>
    body {font-family: Arial; display:flex; align-items:center; justify-content:center; height:100vh; background:#f7f7f7}
    .card {background:white; padding:30px; border-radius:8px; box-shadow:0 6px 18px rgba(0,0,0,0.08); text-align:center}
    </style>
    </head>
    <body>
    <div class="card">
        <h2>Your application has been successfully submitted!</h2>
        <p>Reference ID: ${appDoc._id}</p>
        <p>We will contact you on ${appDoc.phone}.</p>
    </div>
    </body>
    </html>
`);

} catch (err) {
console.error(err);
return res.status(500).send('Server error: ' + err.message);
}
});


// -----------------------------------------------------
// ADMIN API: View all applications
// -----------------------------------------------------
app.get('/applications', async (req, res) => {
try {
const apps = await Application.find().sort({ createdAt: -1 }).limit(100);
res.json(apps);
} catch (err) {
res.status(500).json({ error: err.message });
}
});


// -----------------------------------------------------
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
