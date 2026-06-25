export function notFound(request, response) {
  response.status(404).render("errors/404", { title: "Page not found" });
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) return next(error);
  console.error(error);
  const status = error.status || (error.code === "ER_DUP_ENTRY" ? 409 : 500);
  const message = status === 500 ? "Something went wrong." : error.message;

  if (request.path.startsWith("/api/")) {
    return response.status(status).json({ error: message });
  }

  return response.status(status).render("errors/error", {
    title: "Request failed",
    message,
  });
}
