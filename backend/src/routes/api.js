import { Router } from "express";
import * as controller from "../controllers/apiController.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import * as frontend from "../controllers/frontendController.js";

export const apiRoutes = Router();
apiRoutes.use(adminAuth);
apiRoutes.get("/frontend/home", asyncHandler(frontend.home));
apiRoutes.get("/frontend/categories", asyncHandler(frontend.categories));
apiRoutes.get("/frontend/categories/:slug", asyncHandler(frontend.category));
apiRoutes.get("/frontend/stores", asyncHandler(frontend.stores));
apiRoutes.get("/frontend/stores/:slug", asyncHandler(frontend.store));
apiRoutes.get("/:resource", asyncHandler(controller.list));
apiRoutes.get("/:resource/:id", asyncHandler(controller.get));
apiRoutes.post("/:resource", asyncHandler(controller.save));
apiRoutes.put("/:resource/:id", asyncHandler(controller.save));
apiRoutes.delete("/:resource/:id", asyncHandler(controller.remove));
