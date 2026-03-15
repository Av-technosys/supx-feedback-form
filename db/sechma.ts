import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const reviewTable = pgTable("review", {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 255 }).notNull(),
    contactNumber: varchar("contact_number").notNull(),
    productItem: varchar("product_item").notNull().array(),
    selectStore: varchar("select_store").notNull(),
    message: text("message"),
    reviewVideoLink: text("review_video_link"),
    createdAt: timestamp("created_at").defaultNow(),
})

export const usernameTable = pgTable("username", {
    username: text("username").notNull().primaryKey(),
    passwordHash: text("password_hash").notNull(),
})