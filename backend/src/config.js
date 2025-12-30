function required(name, value) {
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

const config = {
  port: Number(process.env.PORT || 4000),
  jwtSecret: required('JWT_SECRET', process.env.JWT_SECRET),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@molayo.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'ChangeThisPassword123!',
  publicBaseUrl: process.env.PUBLIC_BASE_URL || `http://localhost:${process.env.PORT || 4000}`
};

module.exports = { config };
