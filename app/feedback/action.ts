"use server";

import { db } from "@/db";
import { reviewTable } from "@/db/sechma";

export async function submitReviewAction(data: {
    fullName: string;
    contactNumber: string;
    productItem: string[];
    selectStore: string;
    message?: string;
    reviewVideoLink?: string;
}) {
    try {
        await db.insert(reviewTable).values({
            fullName: data.fullName,
            contactNumber: data.contactNumber,
            productItem: data.productItem,
            selectStore: data.selectStore,
            message: data.message,
            reviewVideoLink: data.reviewVideoLink,
        });
        return { success: true };
    } catch (error) {
        console.error("Failed to insert review:", error);
        return { success: false, error: "Database error" };
    }
}
