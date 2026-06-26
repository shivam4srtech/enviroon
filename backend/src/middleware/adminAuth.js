import crypto from "node:crypto";
import { env } from "../config/env.js";

function safeEqual(left, right) {
  const a = Buffer.from(left || "");
  const b = Buffer.from(right || "");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function adminAuth(request, response, next) {
  if (env.nodeEnv !== "production" && !env.admin.username && !env.admin.password) {
    return next();
  }

  const [scheme, encoded] = (request.get("authorization") || "").split(" ");
  if (scheme === "Basic" && encoded) {
    const [username, password] = Buffer.from(encoded, "base64").toString().split(":");
    if (safeEqual(username, env.admin.username) && safeEqual(password, env.admin.password)) {
      return next();
    }
  }

  response.set("WWW-Authenticate", 'Basic realm="Enviroon Admin", charset="UTF-8"');
  return response.status(401).send("Authentication required.");
}
