const express = require('express');
const router = express.Router();

// Certifications data
const certifications = [
  {
    id: 'microsoft',
    name: 'Microsoft',
    slug: 'microsoft',
    description: 'Microsoft certifications validate your skills in Azure, Microsoft 365, and development technologies.',
    logo: '/images/certifications/microsoft.png',
    courses: [
      'Azure Fundamentals (AZ-900)',
      'Azure Administrator (AZ-104)',
      'Azure Solutions Architect (AZ-305)',
      'Microsoft 365 Certified',
      'Power Platform Developer'
    ],
    studentsCertified: 3500,
    color: '#00A4EF'
  },
  {
    id: 'google',
    name: 'Google',
    slug: 'google',
    description: 'Google Cloud certifications demonstrate your expertise in cloud architecture, data engineering, and machine learning.',
    logo: '/images/certifications/google.png',
    courses: [
      'Google Cloud Digital Leader',
      'Cloud Architect Professional',
      'Data Engineer Professional',
      'Machine Learning Engineer',
      'Cloud Security Engineer'
    ],
    studentsCertified: 2800,
    color: '#4285F4'
  },
  {
    id: 'meta',
    name: 'Meta',
    slug: 'meta',
    description: 'Meta certifications cover frontend development, backend technologies, and digital marketing.',
    logo: '/images/certifications/meta.png',
    courses: [
      'Meta Frontend Developer',
      'Meta Backend Developer',
      'React Native Developer',
      'Digital Marketing Associate',
      'Media Buying Professional'
    ],
    studentsCertified: 1500,
    color: '#0668E1'
  },
  {
    id: 'ibm',
    name: 'IBM',
    slug: 'ibm',
    description: 'IBM certifications in AI, data science, cloud, and cybersecurity are globally recognized.',
    logo: '/images/certifications/ibm.png',
    courses: [
      'IBM Data Science Professional',
      'IBM AI Engineering',
      'IBM Cloud Advocate',
      'IBM Cybersecurity Analyst',
      'IBM Full Stack Developer'
    ],
    studentsCertified: 2200,
    color: '#054ADA'
  },
  {
    id: 'cisco',
    name: 'Cisco',
    slug: 'cisco',
    description: 'Cisco certifications are the industry standard for networking and cybersecurity professionals.',
    logo: '/images/certifications/cisco.png',
    courses: [
      'CCNA - Networking',
      'CCNP Enterprise',
      'CCNP Security',
      'CyberOps Associate',
      'DevNet Associate'
    ],
    studentsCertified: 1800,
    color: '#049FD9'
  },
  {
    id: 'aws',
    name: 'AWS',
    slug: 'aws',
    description: 'AWS certifications validate cloud expertise and open doors to career opportunities worldwide.',
    logo: '/images/certifications/aws.png',
    courses: [
      'AWS Cloud Practitioner',
      'AWS Solutions Architect',
      'AWS Developer Associate',
      'AWS SysOps Administrator',
      'AWS DevOps Engineer'
    ],
    studentsCertified: 4200,
    color: '#FF9900'
  }
];

// GET /api/certifications - Get all certifications
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: certifications.length,
    data: certifications
  });
});

// GET /api/certifications/:slug - Get single certification
router.get('/:slug', (req, res) => {
  const certification = certifications.find(c => c.slug === req.params.slug);
  if (!certification) {
    return res.status(404).json({
      success: false,
      message: 'Certification not found'
    });
  }
  res.json({
    success: true,
    data: certification
  });
});

module.exports = router;
