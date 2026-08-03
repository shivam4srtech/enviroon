import "dotenv/config";

function integer(name, fallback) {
  const value = Number.parseInt(process.env[name] ?? fallback, 10);
  if (!Number.isInteger(value)) throw new Error(`${name} must be an integer.`);
  return value;
}

function withoutTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

const appUrl = withoutTrailingSlash(process.env.APP_URL || process.env.BACKEND_URL || "http://localhost:4000");
const assetUrl = withoutTrailingSlash(process.env.PUBLIC_ASSET_URL || process.env.ASSET_URL || appUrl);

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  host: process.env.HOST || process.env.APP_HOST || "0.0.0.0",
  port: integer("PORT", 4000),
  appUrl,
  assetUrl,
  apiUrl: withoutTrailingSlash(process.env.API_URL || `${appUrl}/api`),
  db: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: integer("DB_PORT", 3306),
    database: process.env.DB_NAME || "enviroon",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    connectionLimit: integer("DB_CONNECTION_LIMIT", 10),
  },
  admin: {
    username: process.env.ADMIN_USERNAME || "",
    password: process.env.ADMIN_PASSWORD || "",
  },
};

if (env.nodeEnv === "production" && (!env.admin.username || !env.admin.password)) {
  throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD are required in production.");
}
