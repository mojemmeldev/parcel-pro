> **Historical scaffold notes (not authoritative).**  
> This file contains early setup notes and includes outdated choices (e.g., Mongoose).  
> For current project decisions, follow `../docs/requirements.md`, `../docs/business-rules.md`, and `../docs/open-questions.md`.  
> Approved stack: Node/Express/TypeScript + MongoDB Native Driver (NO Mongoose), Better Auth, SSLCommerz, REST `/api/v1`, Zod.

1. folder create on stroage device
2. npm init -y
3. npm install express dotenv cors
4. npm install -D typescript tsx nodemon @types/node @types/       express @types/cors
5. npx tsc --init  //typescript init 
6. change the tsconfig.json
        {
            "compilerOptions": {
            "target": "ES2022",
            "module": "Node16",
            "moduleResolution": "Node16",
            "rootDir": "./src",
            "outDir": "./dist",

            "strict": true,
            "esModuleInterop": true,
            "forceConsistentCasingInFileNames": true,
            "skipLibCheck": true,

            "noImplicitReturns": true,
            "noFallthroughCasesInSwitch": true,

            "sourceMap": true,
            "declaration": true,
            "resolveJsonModule": true,
            "types": ["node"]
            },
            "include": ["src/**/*.ts"],
            "exclude": ["node_modules", "dist"]
        }

7. add this scripts in package.json file
    "dev": "nodemon --watch src --ext ts,json --exec tsx src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "type-check": "tsc --noEmit"



(backend folder structure)
                express-typescript-backend/
            ├── src/
            │   ├── config/
            │   │   └── env.ts
            │   ├── errors/
            │   │   └── AppError.ts
            │   ├── middlewares/
            │   │   └── globalErrorHandler.ts
            │   ├── modules/
            │   │   ├── item/
            │   │   │   ├── item.controller.ts
            │   │   │   ├── item.service.ts
            │   │   │   └── item.interface.ts
            │   │   └── item.route.ts
            │   ├── routes/
            │   │   └── index.ts
            │   ├── utils/
            │   │   ├── catchAsync.ts
            │   │   └── sendResponse.ts
            │   ├── app.ts
            │   └── server.ts
            ├── .env
            ├── .env.example
            ├── .gitignore
            ├── .dockerignore
            ├── Dockerfile
            ├── package.json
            └── tsconfig.json




8. create src-server.ts  and src-app.ts (connect to server with app)
    1. server.ts

        import express from "express";
        import app from "./app.js";

        const port = 8000

        const server= app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
        })

    2. app.ts

        import express from "express";
        import cors from "cors";

        const app = express()
        app.use(cors()) //middelware
        app.use(express.json())
        app.use(express.urlencoded({extended:true})) // url encoded middleware


        app.get('/', (req, res) => {
        res.status(200).json({
            success:true,
            message: 'Express TypeScript API in running'
            });
        });

        export default app;

9. create a folder in = src/modules/branch
    1. branch/branch.controller.ts
    2. branch/branch.model.ts
    3. branch/branch.route.ts
    4. branch/branch.service.ts

10. now break the app.ts all section and divison or speareted by routes.

11. every modules folder main point is controller.ts, and other connection and separated funtions

12. controller.ts= modules contorller section
13. route.ts = route created section and connect in controller.ts
14. service.ts = all database functionality section and connect ot controller.ts
15. model.ts = database like (mongodb) decleare in section and connect to controller.ts

16. create a folder = src/routes/index.ts
        every routes declear in index.ts     
        routes/index.ts connection and decleare in app.ts

17. create a folder src/middlewares/globalErrorHanlder.ts
        
        every error fuction and handler section in this file
        globalErrorHandler.ts connect and decleare in app.ts

18. install = npm i donenv
19. create .env file =
        
        PORT=8000
        NODE_ENV=development
        DATABASE_URL=mongodb

20. create folder = src/config/env.ts
        .env file declear and type setting and also declear /db.ts or /server.ts

21. create = src/config/db.ts  its also mongodb connect
        also db connect  and declear /server.ts


*** /modules/branch every single module workflow system==
22. database schema model create on /branch.model.ts
23. create =/branch.interface.ts file and also declear TypeScript
24. also database logical function coding in /branch.service.ts, depend on model and types

25. branches route api logical function create in =/branch.service.ts
        export const BranchService ={
            getAllBranches,
            createBranch,
            getBranchById,
        }
26. branches  route api calling  and cortoll create in =/branch.controll.ts  
        export const BranchController ={
            getAllBranches,
            createBranch,
            getBranchById,
        };
27. branches all api created in =/branch.route.ts

        router.get('/', BranchController.getAllBranches);
        router.post('/', BranchController.createBranch);
        router.get('/:id', BranchController.getBranchById);



