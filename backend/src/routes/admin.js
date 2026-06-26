import { Router } from "express";
import * as controller from "../controllers/adminController.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const adminRoutes = Router();
adminRoutes.use(adminAuth);
adminRoutes.get("/", asyncHandler(controller.dashboard));
adminRoutes.get("/:resource", asyncHandler(controller.list));
adminRoutes.get("/:resource/new", asyncHandler(controller.createForm));
adminRoutes.get("/:resource/:id/edit", asyncHandler(controller.editForm));
adminRoutes.post("/stores/:id/logo", asyncHandler(controller.uploadStoreLogo));
adminRoutes.delete("/stores/:id/logo", asyncHandler(controller.removeStoreLogo));
adminRoutes.post("/stores/:id/faqs", asyncHandler(controller.saveStoreFaq));
adminRoutes.put("/stores/:id/faqs/:faqId", asyncHandler(controller.saveStoreFaq));
adminRoutes.delete("/stores/:id/faqs/:faqId", asyncHandler(controller.removeStoreFaq));
adminRoutes.post("/:resource", asyncHandler(controller.save));
adminRoutes.put("/:resource/:id", asyncHandler(controller.save));
adminRoutes.delete("/:resource/:id", asyncHandler(controller.remove));
