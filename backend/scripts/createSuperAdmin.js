const mongoose = require('mongoose');
const { env } = require('../src/config/environment');
const Admin = require('../src/models/Admin');

const seedSuperAdmin = async () => {
  try {
    console.log('[REVORG Seed] Connecting to database...');
    await mongoose.connect(env.MONGODB_URI);

    const existingAdmin = await Admin.findOne({ email: env.ADMIN.EMAIL.toLowerCase() });
    if (existingAdmin) {
      console.log(`[REVORG Seed] Super Admin (${env.ADMIN.EMAIL}) already exists.`);
      process.exit(0);
    }

    const admin = new Admin({
      name: env.ADMIN.NAME,
      email: env.ADMIN.EMAIL.toLowerCase(),
      password: env.ADMIN.PASSWORD,
      role: 'superadmin',
      isActive: true,
    });

    await admin.save();
    console.log(`[REVORG Seed] Super Admin created successfully!`);
    console.log(`Email: ${env.ADMIN.EMAIL}`);
    console.log(`Role: superadmin`);
    process.exit(0);
  } catch (error) {
    console.error(`[REVORG Seed Error] ${error.message}`);
    process.exit(1);
  }
};

seedSuperAdmin();
