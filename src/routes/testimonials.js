const express = require('express');
const router = express.Router();

// Testimonials data
const testimonials = [
  {
    id: '1',
    name: 'Ahmed Khan',
    initials: 'AK',
    role: 'Data Scientist',
    company: 'TechCorp Pakistan',
    program: 'Data Science',
    content: 'PIICD transformed my career. The Data Science program gave me practical skills that I use every day. The instructors are world-class and the projects are industry-relevant. I landed my dream job within 3 months of completing the program.',
    rating: 5,
    avatar: '/images/testimonials/ahmed-khan.jpg',
    featured: true,
    createdAt: '2026-01-15'
  },
  {
    id: '2',
    name: 'Sara Ali',
    initials: 'SA',
    role: 'Cloud Engineer',
    company: 'AWS Partner Firm',
    program: 'Cloud Computing',
    content: 'The AWS certification from PIICD opened doors to international opportunities. The hands-on labs and real-world scenarios prepared me perfectly for the certification exam. Highly recommended!',
    rating: 5,
    avatar: '/images/testimonials/sara-ali.jpg',
    featured: true,
    createdAt: '2026-01-10'
  },
  {
    id: '3',
    name: 'Usman Malik',
    initials: 'UM',
    role: 'DevOps Lead',
    company: 'StartupX',
    program: 'DevOps',
    content: 'Best investment in my professional development. The instructors are world-class professionals who bring real industry experience to the classroom. The DevOps program completely changed how I approach infrastructure.',
    rating: 5,
    avatar: '/images/testimonials/usman-malik.jpg',
    featured: true,
    createdAt: '2026-01-05'
  },
  {
    id: '4',
    name: 'Fatima Zahra',
    initials: 'FZ',
    role: 'AI Engineer',
    company: 'AI Solutions Ltd',
    program: 'AI Development',
    content: 'The AI Development program at PIICD is exceptional. From neural networks to NLP, every topic was covered in depth. The capstone project helped me build a portfolio that impressed employers.',
    rating: 5,
    avatar: '/images/testimonials/fatima-zahra.jpg',
    featured: false,
    createdAt: '2025-12-20'
  },
  {
    id: '5',
    name: 'Bilal Ahmed',
    initials: 'BA',
    role: 'Full Stack Developer',
    company: 'Global Tech Inc',
    program: 'Web Automation',
    content: 'PIICD\'s Web Automation course taught me skills that are in high demand. I learned Selenium, Puppeteer, and modern testing frameworks. Now I lead the automation team at my company.',
    rating: 5,
    avatar: '/images/testimonials/bilal-ahmed.jpg',
    featured: false,
    createdAt: '2025-12-15'
  },
  {
    id: '6',
    name: 'Ayesha Siddiqui',
    initials: 'AS',
    role: 'RPA Developer',
    company: 'Bank Alfalah',
    program: 'Automation',
    content: 'The Automation program introduced me to RPA and changed my career trajectory. The UiPath certification I earned through PIICD helped me secure a position at a leading bank.',
    rating: 5,
    avatar: '/images/testimonials/ayesha-siddiqui.jpg',
    featured: false,
    createdAt: '2025-12-10'
  }
];

// GET /api/testimonials - Get all testimonials
router.get('/', (req, res) => {
  const { featured, program, limit = 10 } = req.query;
  let filteredTestimonials = [...testimonials];

  if (featured === 'true') {
    filteredTestimonials = filteredTestimonials.filter(t => t.featured);
  }

  if (program) {
    filteredTestimonials = filteredTestimonials.filter(t => 
      t.program.toLowerCase() === program.toLowerCase()
    );
  }

  filteredTestimonials = filteredTestimonials.slice(0, parseInt(limit));

  res.json({
    success: true,
    count: filteredTestimonials.length,
    data: filteredTestimonials
  });
});

// GET /api/testimonials/:id - Get single testimonial
router.get('/:id', (req, res) => {
  const testimonial = testimonials.find(t => t.id === req.params.id);
  if (!testimonial) {
    return res.status(404).json({
      success: false,
      message: 'Testimonial not found'
    });
  }
  res.json({
    success: true,
    data: testimonial
  });
});

module.exports = router;
