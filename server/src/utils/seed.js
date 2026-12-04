import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Lesson } from '../models/Lesson.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { Module } from '../models/Module.js';
import { Payment } from '../models/Payment.js';
import { User } from '../models/User.js';

const SAMPLE_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4'
];

const COURSES_SEED = [
  {
    title: 'Full-Stack MERN Mastery: React, Node.js & MongoDB',
    slug: 'full-stack-mern-mastery',
    subtitle: 'Build scalable production web apps with REST APIs, JWT auth, and Razorpay checkout.',
    description:
      'Master modern full-stack JavaScript engineering from scratch. You will design MongoDB schemas with Mongoose, implement secure JWT and role-based authentication in Express, build responsive React interfaces with Tailwind CSS, and integrate real-world test payments and transactional emails.',
    category: 'Web Development',
    level: 'Intermediate',
    price: 1299,
    originalPrice: 2499,
    thumbnail:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
    instructorName: 'Salma Akther Mim',
    instructorRole: 'Lead Full-Stack Instructor',
    duration: '14h 20m',
    rating: 4.9,
    enrolledCount: 412,
    highlights: [
      'Architect clean Express REST APIs with Zod validation',
      'Implement JWT authentication, password reset, and email verification',
      'Integrate Razorpay Test Mode with server-side HMAC verification',
      'Deploy React + Node applications cleanly to cloud platforms'
    ],
    requirements: [
      'Basic familiarity with HTML, CSS, and JavaScript ES6+',
      'Node.js installed locally for hands-on exercises'
    ],
    modules: [
      {
        title: 'Foundations & Express API Architecture',
        description: 'Project scaffolding, environment setup, MongoDB models, and error handling.',
        lessons: [
          {
            title: 'Course Roadmap & Full-Stack Architecture Overview',
            description: 'Understand how the React client, Express API, and MongoDB Atlas interact.',
            videoUrl: SAMPLE_VIDEOS[0],
            durationSeconds: 360,
            durationLabel: '06:00',
            isFreePreview: true
          },
          {
            title: 'Designing Mongoose Schemas & Relationships',
            description: 'Model Users, Courses, Modules, Lessons, and Enrollments cleanly.',
            videoUrl: SAMPLE_VIDEOS[1],
            durationSeconds: 540,
            durationLabel: '09:00',
            isFreePreview: false
          },
          {
            title: 'JWT Auth, Bcrypt Hashing & Role Middleware',
            description: 'Protect private and admin routes using signed JSON Web Tokens.',
            videoUrl: SAMPLE_VIDEOS[2],
            durationSeconds: 620,
            durationLabel: '10:20',
            isFreePreview: false
          }
        ]
      },
      {
        title: 'React Frontend, State & Payments',
        description: 'Build responsive student and admin portals wired to live REST endpoints.',
        lessons: [
          {
            title: 'Building Reusable Course Cards & Filterable Catalogue',
            description: 'Implement debounced search, category tabs, and sorting.',
            videoUrl: SAMPLE_VIDEOS[3],
            durationSeconds: 480,
            durationLabel: '08:00',
            isFreePreview: false
          },
          {
            title: 'Razorpay Order Creation & HMAC Signature Verification',
            description: 'Verify payment signatures securely on the backend before unlocking lessons.',
            videoUrl: SAMPLE_VIDEOS[4],
            durationSeconds: 590,
            durationLabel: '09:50',
            isFreePreview: false
          }
        ]
      }
    ]
  },
  {
    title: 'Node.js Microservices & Secure Backend Engineering',
    slug: 'nodejs-microservices-backend',
    subtitle: 'Design resilient APIs, rate limiters, caching strategies, and automated testing.',
    description:
      'Go beyond basic CRUD endpoints. Learn production-grade backend patterns including rate limiting, cryptographic one-time tokens, transactional emails with Nodemailer, MongoDB aggregation pipelines, and structured error handling.',
    category: 'Backend & APIs',
    level: 'Advanced',
    price: 1499,
    originalPrice: 2899,
    thumbnail:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
    instructorName: 'Tariqul Hasan',
    instructorRole: 'Principal Backend Architect',
    duration: '11h 45m',
    rating: 4.8,
    enrolledCount: 285,
    highlights: [
      'Master Express middleware pipelines and security headers',
      'Build one-time expiring verification and password reset flows',
      'Write high-speed MongoDB aggregation queries',
      'Implement payment webhooks and idempotent order processing'
    ],
    requirements: ['Working knowledge of JavaScript and basic Express routes'],
    modules: [
      {
        title: 'Security & Authentication Patterns',
        description: 'Hardening Node.js services against common web vulnerabilities.',
        lessons: [
          {
            title: 'Cryptographic Hashing & Single-Use Email Tokens',
            description: 'Store SHA-256 hashes instead of raw tokens in MongoDB.',
            videoUrl: SAMPLE_VIDEOS[1],
            durationSeconds: 450,
            durationLabel: '07:30',
            isFreePreview: true
          },
          {
            title: 'Rate Limiting, Helmet & Input Validation with Zod',
            description: 'Reject malformed payloads early with clear validation feedback.',
            videoUrl: SAMPLE_VIDEOS[2],
            durationSeconds: 510,
            durationLabel: '08:30',
            isFreePreview: false
          }
        ]
      },
      {
        title: 'Aggregation & Transactional Workflows',
        description: 'Efficient reporting and reliable multi-step operations.',
        lessons: [
          {
            title: 'MongoDB Aggregation for Analytics Dashboards',
            description: 'Compute revenue, enrollment counts, and lesson totals in one pass.',
            videoUrl: SAMPLE_VIDEOS[5],
            durationSeconds: 600,
            durationLabel: '10:00',
            isFreePreview: false
          }
        ]
      }
    ]
  },
  {
    title: 'UI/UX Design Systems with Figma & Tailwind CSS',
    slug: 'ui-ux-design-systems-tailwind',
    subtitle: 'Craft accessible interfaces, typography hierarchies, and component libraries.',
    description:
      'Bridge the gap between design and frontend development. Learn visual hierarchy, responsive grids, micro-interactions, accessible contrast ratios, and how to translate Figma design tokens cleanly into Tailwind CSS.',
    category: 'UI/UX Design',
    level: 'Beginner',
    price: 799,
    originalPrice: 1499,
    thumbnail:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1000&q=80',
    instructorName: 'Nadia Rahman',
    instructorRole: 'Staff Product Designer',
    duration: '8h 15m',
    rating: 4.9,
    enrolledCount: 530,
    highlights: [
      'Build scalable color palettes and typographic scales',
      'Design responsive landing pages and SaaS dashboards',
      'Translate components into clean Tailwind utility classes',
      'Audit accessibility and keyboard focus states'
    ],
    requirements: ['No prior design experience required'],
    modules: [
      {
        title: 'Visual Foundations & Layout Systems',
        description: 'Spacing, rhythm, contrast, and responsive grid mastery.',
        lessons: [
          {
            title: 'Typography, Scale & Editorial Visual Hierarchy',
            description: 'Make interfaces scannable and calm without visual clutter.',
            videoUrl: SAMPLE_VIDEOS[3],
            durationSeconds: 400,
            durationLabel: '06:40',
            isFreePreview: true
          },
          {
            title: 'Responsive Dashboards & Card Architecture',
            description: 'Structure complex metrics and tables across mobile and desktop.',
            videoUrl: SAMPLE_VIDEOS[4],
            durationSeconds: 495,
            durationLabel: '08:15',
            isFreePreview: false
          }
        ]
      }
    ]
  },
  {
    title: 'Cloud Deployment, Docker & CI/CD Workflows',
    slug: 'cloud-deployment-docker-cicd',
    subtitle: 'Ship React and Node.js apps reliably with containers, Vercel, and Render.',
    description:
      'Understand the complete lifecycle from local development to live production deployments. Learn environment variable hygiene, Docker multi-stage builds, GitHub Actions workflows, and MongoDB Atlas network security.',
    category: 'Cloud & DevOps',
    level: 'Intermediate',
    price: 999,
    originalPrice: 1999,
    thumbnail:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
    instructorName: 'Arif Chowdhury',
    instructorRole: 'Cloud Infrastructure Engineer',
    duration: '9h 50m',
    rating: 4.7,
    enrolledCount: 198,
    highlights: [
      'Containerize full-stack applications with Docker Compose',
      'Automate linting, builds, and deployments on GitHub push',
      'Manage production secrets safely without leaking credentials',
      'Monitor API health checks and uptime alerts'
    ],
    requirements: ['Basic command line and Git familiarity'],
    modules: [
      {
        title: 'Containers & Production Environments',
        description: 'Reproducible builds and secret management best practices.',
        lessons: [
          {
            title: 'Writing Clean Dockerfiles for Node & Vite',
            description: 'Optimize image size and layer caching.',
            videoUrl: SAMPLE_VIDEOS[5],
            durationSeconds: 530,
            durationLabel: '08:50',
            isFreePreview: true
          },
          {
            title: 'Deploying Frontend & Backend with Zero Downtime',
            description: 'Configure CORS, HTTPS origins, and health checks.',
            videoUrl: SAMPLE_VIDEOS[0],
            durationSeconds: 470,
            durationLabel: '07:50',
            isFreePreview: false
          }
        ]
      }
    ]
  },
  {
    title: 'Applied Python & Data Analytics Bootcamp',
    slug: 'applied-python-data-analytics',
    subtitle: 'Analyze real datasets, build clean visualizations, and automate reporting.',
    description:
      'Learn practical data analysis with Python. Work through data cleaning, exploratory analysis, statistical summaries, and dashboard storytelling so you can turn raw spreadsheets into actionable business insights.',
    category: 'Data & AI',
    level: 'Beginner',
    price: 899,
    originalPrice: 1799,
    thumbnail:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    instructorName: 'Farhana Kabir',
    instructorRole: 'Lead Data Scientist',
    duration: '10h 10m',
    rating: 4.8,
    enrolledCount: 344,
    highlights: [
      'Clean messy CSV and JSON datasets with confidence',
      'Summarize metrics using grouping and pivot aggregations',
      'Create executive-ready charts and reports',
      'Prepare structured features for predictive models'
    ],
    requirements: ['Curiosity to work with numbers and logic'],
    modules: [
      {
        title: 'Data Wrangling & Exploratory Analysis',
        description: 'Core workflows for transforming raw tabular data.',
        lessons: [
          {
            title: 'Inspecting Missing Values & Outliers',
            description: 'Diagnose real-world dataset quirks systematically.',
            videoUrl: SAMPLE_VIDEOS[2],
            durationSeconds: 440,
            durationLabel: '07:20',
            isFreePreview: true
          },
          {
            title: 'Visualizing Trends & Cohort Retention',
            description: 'Choose the right chart type for each analytical question.',
            videoUrl: SAMPLE_VIDEOS[3],
            durationSeconds: 520,
            durationLabel: '08:40',
            isFreePreview: false
          }
        ]
      }
    ]
  },
  {
    title: 'Web Development Launchpad: HTML, CSS & Modern JS',
    slug: 'web-dev-launchpad-starter',
    subtitle: 'Free starter track to master semantic HTML, Flexbox/Grid, and interactive DOM.',
    description:
      'Start your coding journey with zero barriers. This free foundational course guides you through building responsive web pages from scratch, understanding Flexbox & CSS Grid, and writing clean interactive JavaScript.',
    category: 'Mobile & Web Basics',
    level: 'Beginner',
    price: 0,
    originalPrice: 499,
    thumbnail:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
    instructorName: 'Salma Akther Mim',
    instructorRole: 'Lead Full-Stack Instructor',
    duration: '4h 30m',
    rating: 4.9,
    enrolledCount: 890,
    highlights: [
      'Write clean semantic HTML5 structures',
      'Master CSS Flexbox and Grid layouts',
      'Handle browser events and fetch API data',
      'Complete a responsive portfolio mini-project'
    ],
    requirements: ['Any laptop with a modern web browser'],
    modules: [
      {
        title: 'HTML, CSS & Responsive Layouts',
        description: 'Build strong fundamentals for modern web engineering.',
        lessons: [
          {
            title: 'How the Web Works & Semantic HTML',
            description: 'Requests, responses, accessibility landmarks, and document structure.',
            videoUrl: SAMPLE_VIDEOS[0],
            durationSeconds: 320,
            durationLabel: '05:20',
            isFreePreview: true
          },
          {
            title: 'Flexbox & CSS Grid in Practice',
            description: 'Create adaptive navigation bars and multi-column grids.',
            videoUrl: SAMPLE_VIDEOS[4],
            durationSeconds: 460,
            durationLabel: '07:40',
            isFreePreview: true
          }
        ]
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await connectDatabase();

    // 1. Ensure Demo Admin and Demo Student accounts exist
    let admin = await User.findOne({ email: 'admin@skillforge.edu' });
    if (!admin) {
      admin = await User.create({
        name: 'Salma Akther Mim (Admin)',
        email: 'admin@skillforge.edu',
        password: 'Admin@12345',
        role: 'admin',
        isEmailVerified: true,
        bio: 'Platform Administrator & Lead Full-Stack Instructor at SkillForge.'
      });
      console.log('Created admin user: admin@skillforge.edu');
    }

    let student = await User.findOne({ email: 'student@skillforge.edu' });
    if (!student) {
      student = await User.create({
        name: 'Demo Learner',
        email: 'student@skillforge.edu',
        password: 'Student@12345',
        role: 'student',
        isEmailVerified: true,
        bio: 'Aspiring Full-Stack Engineer building real-world projects.'
      });
      console.log('Created student user: student@skillforge.edu');
    }

    // 2. Seed Courses, Modules, and Lessons idempotently by slug
    let firstCourseId = null;
    let firstCourseFirstLessonId = null;
    let firstCourseLessonCount = 0;

    for (const courseData of COURSES_SEED) {
      let course = await Course.findOne({ slug: courseData.slug });
      if (!course) {
        const { modules, ...courseFields } = courseData;
        course = await Course.create({
          ...courseFields,
          createdBy: admin._id
        });

        let modOrder = 1;
        for (const modData of modules) {
          const mod = await Module.create({
            courseId: course._id,
            title: modData.title,
            description: modData.description,
            order: modOrder++
          });

          let lesOrder = 1;
          for (const lesData of modData.lessons) {
            const lesson = await Lesson.create({
              courseId: course._id,
              moduleId: mod._id,
              title: lesData.title,
              description: lesData.description,
              videoUrl: lesData.videoUrl,
              durationSeconds: lesData.durationSeconds,
              durationLabel: lesData.durationLabel,
              order: lesOrder++,
              isFreePreview: Boolean(lesData.isFreePreview),
              resources: [
                {
                  title: 'Lesson Reference Guide',
                  url: 'https://developer.mozilla.org/en-US/'
                }
              ]
            });

            if (courseData.slug === 'full-stack-mern-mastery' && !firstCourseFirstLessonId) {
              firstCourseFirstLessonId = lesson._id;
            }
          }
        }
        console.log(`Seeded course: ${course.title}`);
      }

      if (courseData.slug === 'full-stack-mern-mastery') {
        firstCourseId = course._id;
        firstCourseLessonCount = await Lesson.countDocuments({ courseId: course._id });
        if (!firstCourseFirstLessonId) {
          const firstLesson = await Lesson.findOne({ courseId: course._id }).sort({ order: 1 });
          firstCourseFirstLessonId = firstLesson?._id;
        }
      }
    }

    // 3. Seed one active sample enrollment for the demo student so Dashboard & Progress UI shine immediately
    if (firstCourseId && student) {
      const existingEnrollment = await Enrollment.findOne({
        userId: student._id,
        courseId: firstCourseId
      });

      if (!existingEnrollment) {
        const payment = await Payment.create({
          userId: student._id,
          courseId: firstCourseId,
          razorpayOrderId: 'order_seed_demo_001',
          razorpayPaymentId: 'pay_seed_demo_001',
          razorpaySignature: 'seed_verified_signature',
          amount: 129900,
          currency: 'INR',
          gatewayMode: 'sandbox',
          status: 'verified',
          verifiedAt: new Date()
        });

        const enrollment = await Enrollment.create({
          userId: student._id,
          courseId: firstCourseId,
          paymentId: payment._id,
          status: 'active',
          enrolledAt: new Date(),
          completedLessonsCount: firstCourseFirstLessonId ? 1 : 0,
          totalLessonsCount: firstCourseLessonCount,
          progressPercent:
            firstCourseLessonCount > 0 && firstCourseFirstLessonId
              ? Math.round((1 / firstCourseLessonCount) * 100)
              : 0,
          lastAccessedLessonId: firstCourseFirstLessonId
        });

        payment.enrollmentId = enrollment._id;
        await payment.save();

        if (firstCourseFirstLessonId) {
          await LessonProgress.create({
            userId: student._id,
            courseId: firstCourseId,
            lessonId: firstCourseFirstLessonId,
            isCompleted: true,
            completedAt: new Date(),
            watchedSeconds: 360
          });
        }

        console.log('Seeded active demo enrollment & initial progress for student@skillforge.edu');
      }
    }

    console.log('Seed completed successfully.');
  } catch (err) {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
