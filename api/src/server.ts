

import app from "./app.js";
import connectDB from "./config/db.js";
import env from "./config/env.js";


const startServer = async (): Promise<void> => {
  try {
    await connectDB(); //come from /config/db.ts
    app.listen(env.PORT, () => { // app is come from app.ts and connect with env.ts
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error('Application startup failed:', error);
    process.exit(1);
  }
};
startServer();