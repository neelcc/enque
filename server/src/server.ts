import app from "./app.js";
import { Config } from "./config/index.js";
import logger from "./config/logger.js";
import { prisma } from "./lib/prisma.js";

const startServer = () => {
    const PORT = Config.PORT || 5502;
    try {

        
        app.listen(PORT, () => logger.info(`Listening on port ${PORT}`));
        
    } catch (err: unknown) {
        if (err instanceof Error) {
            logger.error(err.message);
            logger.on("finish", () => {
                process.exit(1);
            });
        } 
    }
};

startServer();
