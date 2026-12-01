const AppConfig = () => ({
  app: {
    port: process.env.PORT,
    prefix: process.env.PREFIX,
    enableCors: process.env.ENABLE_CORS
  },
  database: {
    url: process.env.DATABASE_URL
  },
  password: {
    salt: process.env.PASSWORD_SALT
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN
  },
  upload: {
    directory: process.env.UPLOAD_DIRECTORY
  },
  storage: {
    directory: process.env.STORAGE_DIRECTORY
  },
  stream: {
    secret: process.env.STREAM_SECRET
  }
});

export default AppConfig;
