import { Router } from "express";
import { BranchRoutes } from "../modules/branch/branch.route.js";

 
 

 const router = Router();

 const moduleRoutes =[
    {
        path:'/branches',// api route for branch
        route: BranchRoutes // connected from to branch.route.ts
    }
 ];
 moduleRoutes.forEach((route)=>{
    router.use(route.path, route.route)
 })

 export default router; // declear also app.ts