const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { env } = require('./config/environment');
const { errorHandler } = require('./middlewares/error.middleware');
const { generalLimiter } = require('./middlewares/rateLimit.middleware');

// Route imports
const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const categoryRoutes = require('./routes/category.routes');
const enquiryRoutes = require('./routes/enquiry.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const uploadRoutes = require('./routes/upload.routes');
const cityRoutes = require('./routes/city.routes');
const miscRoutes = require('./routes/misc.routes');
const homepageRoutes = require('./routes/homepage.routes');
const ourStoryRoutes = require('./routes/ourstory.routes');
const contactInfoRoutes = require('./routes/contactinfo.routes');
const blogRoutes = require('./routes/blog.routes');

const app = express();

// Security HTTP headers
app.use(helmet());

// Cross-Origin Resource Sharing configuration
const allowedOrigins = [
  env.FRONTEND_URL,
  'http://localhost:3000',
  'http://127.0.0.1:3000'
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(null, true); // Allow during local development
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// General Rate Limiting
app.use(generalLimiter);

// Body parsers
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());

// Health Check API
app.get(['/health', '/api/health'], (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'REVORG Corporate Gifting API Suite',
    environment: env.NODE_ENV,
  });
});

// Mount Routes under both '/api' and '/' so requests work regardless of whether /api was included in NEXT_PUBLIC_API_BASE_URL
const mountAllRoutes = (prefix) => {
  app.use(`${prefix}/auth`, authRoutes);
  app.use(`${prefix}/products`, productRoutes);
  app.use(`${prefix}/categories`, categoryRoutes);
  app.use(`${prefix}/enquiries`, enquiryRoutes);
  app.use(`${prefix}/dashboard`, dashboardRoutes);
  app.use(`${prefix}/upload`, uploadRoutes);
  app.use(`${prefix}/cities`, cityRoutes);
  app.use(`${prefix}/homepage`, homepageRoutes);
  app.use(`${prefix}/our-story`, ourStoryRoutes);
  app.use(`${prefix}/contact-info`, contactInfoRoutes);
  app.use(`${prefix}/blogs`, blogRoutes);
  app.use(prefix || '/', miscRoutes);
};

mountAllRoutes('/api');
mountAllRoutes('');

// Catch 404
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `API Route ${req.originalUrl} not found on REVORG server`,
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

module.exports = app;
