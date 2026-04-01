const multer = require('multer');
const path = require('path');
const express = require('express');
const router = express.Router();

// ============================
// 📁 MULTER STORAGE CONFIG
// ============================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'Program Uploads');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ============================
// 📦 IN-MEMORY DATA
// ============================
const programs = [
  {
    id: 'data-science',
    name: 'Data Science',
    slug: 'data-science',
    description:
      'Master data analysis, machine learning, and statistical modeling with hands-on projects using Python, R, and industry-standard tools.',
    duration: '6 months',
    level: 'Beginner to Advanced',
    icon: 'Database',
    features: [
      'Python & R Programming',
      'Machine Learning Algorithms',
      'Data Visualization',
      'Big Data Technologies',
      'Real-world Projects'
    ],
    certifications: ['Microsoft', 'IBM'],
    price: 'PKR 150,000',
    image: '/images/programs/data-science.jpg',
    studentsEnrolled: 2500,
    rating: 4.8
  }
];

// ============================
// ✅ GET ALL PROGRAMS
// ============================
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: programs.length,
    data: programs
  });
});

// ============================
// ✅ FEATURED PROGRAMS
// ============================
router.get('/featured/list', (req, res) => {
  const featured = programs.slice(0, 3);

  res.json({
    success: true,
    count: featured.length,
    data: featured
  });
});

// ============================
// ✅ GET SINGLE PROGRAM
// ============================
router.get('/:slug', (req, res) => {
  const program = programs.find(p => p.slug === req.params.slug);

  if (!program) {
    return res.status(404).json({
      success: false,
      message: 'Program not found'
    });
  }

  res.json({
    success: true,
    data: program
  });
});

// ============================
// ✅ ADD PROGRAM (POST)
// ============================
router.post('/', upload.single('image'), (req, res) => {
  const newProgram = {
    id: Date.now().toString(),
    name: req.body.name,
    slug: req.body.slug,
    description: req.body.description,
    duration: req.body.duration,
    level: req.body.level,
    icon: req.body.icon,
    features: req.body.features || [],
    certifications: req.body.certifications || [],
    price: req.body.price,
    image: req.file
      ? `/Program Uploads/${req.file.filename}`
      : '',
    studentsEnrolled: req.body.studentsEnrolled || 0,
    rating: req.body.rating || 0
  };

  programs.push(newProgram);

  res.status(201).json({
    success: true,
    message: 'Program added successfully',
    data: newProgram
  });
});

// ============================
// ✅ UPDATE PROGRAM (PUT)
// ============================
router.put('/:slug', upload.single('image'), (req, res) => {
  const index = programs.findIndex(p => p.slug === req.params.slug);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Program not found'
    });
  }

  programs[index] = {
    ...programs[index],
    ...req.body,
    image: req.file
      ? `/Program Uploads/${req.file.filename}`
      : programs[index].image
  };

  res.json({
    success: true,
    message: 'Program updated successfully',
    data: programs[index]
  });
});

// ============================
// ✅ DELETE PROGRAM
// ============================
router.delete('/:slug', (req, res) => {
  const index = programs.findIndex(p => p.slug === req.params.slug);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Program not found'
    });
  }

  const deletedProgram = programs.splice(index, 1);

  res.json({
    success: true,
    message: 'Program deleted successfully',
    data: deletedProgram[0]
  });
});

// ============================
module.exports = router;