import { describe, it, expect } from "vitest";
import { Config } from "../config/index.js";

// create a dummy test file to ensure that the test runner is working correctly
describe("Dummy test", () => {
    it("should pass", () => {   
        console.log("Dummy test passed",process.env.NODE_ENV,  process.env.DIRECT_URL, process.env.DATABASE_URL);
        console.log(Config.NODE_ENV, Config.DIRECT_URL, Config.DATABASE_URL);
        
        expect(true).toBe(true);
    });
})
