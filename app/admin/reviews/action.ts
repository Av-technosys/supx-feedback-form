"use server";

import { db } from "@/db";
import { reviewTable } from "@/db/sechma";
import { ilike, and, sql, arrayContains, count } from "drizzle-orm";

export async function fetchFilteredReviews(filters: {
    name?: string;
    mobile?: string;
    location?: string;
    item?: string;
    page?: number;
    limit?: number;
}) {
    try {
        const queryFilters = [];

        if (filters.name) {
            queryFilters.push(ilike(reviewTable.fullName, `%${filters.name}%`));
        }

        if (filters.mobile) {
            queryFilters.push(ilike(reviewTable.contactNumber, `%${filters.mobile}%`));
        }

        if (filters.location) {
            queryFilters.push(ilike(reviewTable.selectStore, `%${filters.location}%`));
        }

        if (filters.item) {
            // Check if the array contains this item
            queryFilters.push(arrayContains(reviewTable.productItem, [filters.item]));
        }

        const page = filters.page || 1;
        const limit = filters.limit || 10;
        const offset = (page - 1) * limit;

        const whereCondition = queryFilters.length > 0 ? and(...queryFilters) : undefined;

        // Fetch paginated data
        const data = await db
            .select()
            .from(reviewTable)
            .where(whereCondition)
            .orderBy(sql`${reviewTable.createdAt} DESC`)
            .limit(limit)
            .offset(offset);

        // Fetch total count for pagination
        const totalCountResult = await db
            .select({ count: count() })
            .from(reviewTable)
            .where(whereCondition);

        const totalCount = totalCountResult[0].count;
        const totalPages = Math.ceil(totalCount / limit);

        return { success: true, data, totalCount, totalPages, currentPage: page };
    } catch (error) {
        console.error("Failed to fetch reviews:", error);
        return { success: false, error: "Database error" };
    }
}
