import "dotenv/config";

const env = {
  port: process.env.PORT,
  databaseUri: process.env.DATABASE_URI,
};

export default env;
