import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import helmet from "helmet";
import methodOverride from "method-override";
import morgan from "morgan";
import { env } from "./config/env.js";
import { adminRoutes } from "./routes/admin.js";
import { apiRoutes } from "./routes/api.js";
import { errorHandler, notFound } from "./middleware/errors.js";

const root = path.dirname(fileURLToPath(import.meta.url));
export const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(root, "views"));
app.locals.appUrl = env.appUrl;
app.locals.formatDate = (value) => value ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value)) : "No expiry";

app.use(helmet({
  contentSecurityPolicy: false,
  // Allow store logos/uploads to load on frontend domains (e.g. *.enviroon.com).
  crossOriginResourcePolicy: { policy: "cross-origin" },
}));
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

const publicDir = path.join(root, "public");
app.use("/uploads", express.static(path.join(publicDir, "uploads"), {
  fallthrough: false,
  index: false,
  maxAge: "365d",
  immutable: true,
}));
app.use(express.static(publicDir));

app.get("/health", (request, response) => response.json({ status: "ok" }));
app.use("/api", apiRoutes);
app.use("/admin", adminRoutes);
app.get("/", (request, response) => response.redirect("/admin"));
app.use(notFound);
app.use(errorHandler);
