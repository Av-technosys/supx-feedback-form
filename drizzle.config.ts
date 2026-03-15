import { defineConfig } from "drizzle-kit";
import { DATABASE_URL } from "./env";

export default defineConfig({
    out: "./db/migrations",
    dialect: "postgresql",
    schema: "./db/sechma.ts",
    dbCredentials: {
        url: DATABASE_URL,
    },
});
