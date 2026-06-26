import winston from "winston";
import { Config } from "./index.js";

const logger = winston.createLogger({
    level: "info",
    defaultMeta: {
        serviceName: "clinic-ops",
    },
    transports: [
        new winston.transports.File({
            dirname: "logs",
            filename: "combined.log",
            level: "info",
            silent: Config.NODE_ENV === "dev",
        }),
        new winston.transports.File({
            dirname: "logs",
            filename: "error.log",
            level: "error",
            silent: Config.NODE_ENV === "dev",
        }),
        new winston.transports.Console({
            level: "info",
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            silent: Config.NODE_ENV === "dev",
        }),
    ],
});

export default logger;