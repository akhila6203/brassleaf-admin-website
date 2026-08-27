const path = require('path');
const express = require('express');
const cors = require('cors');

const env = require('./config/env');
const pool = require('./config/db');
const P = require('./config/prefix');

const errorHandler = require('./middleware/errorHandler');
const { ensureUploadDir } = require('./services/mediaService');

const authRouter = require('./routes/auth');
const customerAuthRouter =
  require('./routes/customerAuth');
const dashboardRouter = require('./routes/dashboard');

const productsRouter = require('./routes/products');
const publicProductsRouter = require('./routes/publicProducts');

const categoriesRouter = require('./routes/categories');
const publicCategoriesRouter = require('./routes/publicCategories');

const ordersRouter = require('./routes/orders');
const customersRouter = require('./routes/customers');
const paymentsRouter = require('./routes/payments');
const couponsRouter = require('./routes/coupons');
const shippingRouter = require('./routes/shipping');
const usersRouter = require('./routes/users');
const mediaRouter = require('./routes/media');


const app = express();

app.use(
  cors({
    origin: env.frontendUrl || '*',
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

const uploadDir = ensureUploadDir();

app.use(
  '/uploads',
  express.static(uploadDir)
);

/* =========================================================
   HEALTH
========================================================= */

app.get('/api/health', async (req, res) => {
  try {
    const [[row]] = await pool.query(
      'SELECT DATABASE() AS db, COUNT(*) AS users FROM ??',
      [`${P}users`]
    );

    res.json({
      status: 'ok',
      db: 'connected',
      database: row.db,
      prefix: P,
      users: row.users,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: err.message,
    });
  }
});

/* =========================================================
   SETTINGS
========================================================= */

app.get('/api/settings', async (req, res) => {
  res.json({
    site_url: env.wpSiteUrl,
    prefix: P,
    hpos: true,
    currency: 'INR',
  });
});

/* =========================================================
   AUTH
========================================================= */

app.use(
  '/api/auth',
  authRouter
);
app.use(
  '/api/auth/customer',
  customerAuthRouter
);

/* =========================================================
   PUBLIC CUSTOMER APIs

   NO ADMIN LOGIN REQUIRED
========================================================= */

app.use(
  '/api/products',
  publicProductsRouter
);

app.use(
  '/api/categories',
  publicCategoriesRouter
);

/* =========================================================
   ADMIN APIs

   PRODUCTS AND CATEGORIES ARE PROTECTED
========================================================= */

app.use(
  '/api/admin/products',
  productsRouter
);

app.use(
  '/api/admin/categories',
  categoriesRouter
);

/* =========================================================
   OTHER EXISTING ROUTES
========================================================= */

app.use(
  '/api/dashboard',
  dashboardRouter
);

app.use(
  '/api/orders',
  ordersRouter
);

app.use(
  '/api/customers',
  customersRouter
);

app.use(
  '/api/payments',
  paymentsRouter
);

app.use(
  '/api/coupons',
  couponsRouter
);

app.use(
  '/api/shipping',
  shippingRouter
);

app.use(
  '/api/users',
  usersRouter
);

app.use(
  '/api/media',
  mediaRouter
);

/* =========================================================
   ERROR HANDLER
========================================================= */

app.use(errorHandler);

module.exports = app;



// const path = require('path');
// const express = require('express');
// const cors = require('cors');
// const env = require('./config/env');
// const pool = require('./config/db');
// const P = require('./config/prefix');
// const errorHandler = require('./middleware/errorHandler');
// const { ensureUploadDir } = require('./services/mediaService');

// const authRouter = require('./routes/auth');
// const dashboardRouter = require('./routes/dashboard');
// const productsRouter = require('./routes/products');
// const categoriesRouter = require('./routes/categories');
// const ordersRouter = require('./routes/orders');
// const customersRouter = require('./routes/customers');
// const paymentsRouter = require('./routes/payments');
// const couponsRouter = require('./routes/coupons');
// const shippingRouter = require('./routes/shipping');
// const usersRouter = require('./routes/users');
// const mediaRouter = require('./routes/media');

// const app = express();

// app.use(cors({ origin: env.frontendUrl || '*' }));
// app.use(express.json({ limit: '2mb' }));
// app.use(express.urlencoded({ extended: true }));

// const uploadDir = ensureUploadDir();
// app.use('/uploads', express.static(uploadDir));

// app.get('/api/health', async (req, res) => {
//   try {
//     const [[row]] = await pool.query('SELECT DATABASE() AS db, COUNT(*) AS users FROM ??', [
//       `${P}users`,
//     ]);
//     res.json({
//       status: 'ok',
//       db: 'connected',
//       database: row.db,
//       prefix: P,
//       users: row.users,
//       timestamp: new Date().toISOString(),
//     });
//   } catch (err) {
//     res.status(500).json({ status: 'error', message: err.message });
//   }
// });

// app.get('/api/settings', async (req, res) => {
//   res.json({
//     site_url: env.wpSiteUrl,
//     prefix: P,
//     hpos: true,
//     currency: 'INR',
//   });
// });

// app.use('/api/auth', authRouter);
// app.use('/api/dashboard', dashboardRouter);
// app.use('/api/products', productsRouter);
// app.use('/api/categories', categoriesRouter);
// app.use('/api/orders', ordersRouter);
// app.use('/api/customers', customersRouter);
// app.use('/api/payments', paymentsRouter);
// app.use('/api/coupons', couponsRouter);
// app.use('/api/shipping', shippingRouter);
// app.use('/api/users', usersRouter);
// app.use('/api/media', mediaRouter);

// app.use(errorHandler);

// module.exports = app;
