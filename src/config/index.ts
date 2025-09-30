import { config } from "dotenv";
config();

const configs = {
  env: <string>process.env.NODE_ENV,
  db: {
    dev: <string>process.env.DB_DEV_REMOTE,
    qa: <string>process.env.DB_QA_REMOTE,
    prod: <string>process.env.DB_PROD_REMOTE,
    local: <string>process.env.DB_LOCAL,
  },
  jwt: {
    secret: <string>process.env.JWT_SECRET,
    expires_in: <string>process.env.JWT_EXPIRES_IN,
  },
  api_key: <string>process.env.API_KEY,
  delete_key: <string>process.env.DELETE_KEY,
  email: {
    user: <string>process.env.EMAIL_USER,
    host: <string>process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT as unknown as number,
    password: <string>process.env.EMAIL_PASSWORD,
  },
};

export { configs };
