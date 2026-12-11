import { BranchController } from "./branch.controller.js";
import express  from "express";

const router = express.Router()

router.get('/', BranchController.getAllBranches);// coming from branch.controller.ts
router.post('/', BranchController.createBranch);// coming from branch.controller.ts
router.get('/:id', BranchController.getBranchById);// coming from branch.controller.ts

export const BranchRoutes=router // BranchRoutes also declear routes/index.ts