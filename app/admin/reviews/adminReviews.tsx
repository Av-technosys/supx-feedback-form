"use client";

import { useState, useEffect } from "react";
import { fetchFilteredReviews } from "./action";
import { useDebounce } from "use-debounce";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";
import { User, Phone, PlayCircle } from "lucide-react";
import { PRODUCT_ITEMS, STORES } from "@/constants/options";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { useRouter, useSearchParams } from "next/navigation";

export default function AdminReviewsPage() {
    const searchParams = useSearchParams();
    const SearchParamPageNumber = Number(searchParams.get("page") || 1);
    console.log(searchParams.get("page"));
    const [nameFilter, setNameFilter] = useState(searchParams.get("name") || "");
    const [mobileFilter, setMobileFilter] = useState(searchParams.get("mobile") || "");
    const [locationFilter, setLocationFilter] = useState(searchParams.get("location") || "");
    const [itemFilter, setItemFilter] = useState(searchParams.get("item") || "");

    const [debouncedName] = useDebounce(nameFilter, 300);
    const [debouncedMobile] = useDebounce(mobileFilter, 300);
    const [debouncedLocation] = useDebounce(locationFilter, 300);
    const [debouncedItem] = useDebounce(itemFilter, 300);

    const [reviews, setReviews] = useState<{
        id: number;
        fullName: string;
        contactNumber: string;
        selectStore: string;
        productItem: string[] | null;
        message: string | null;
        reviewVideoLink: string | null;
        createdAt: Date | null;
    }[]>([]);

    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    const [prevFilters, setPrevFilters] = useState({ name: "", mobile: "", location: "", item: "" });

    // Derive state for resetting pagination safely
    if (
        prevFilters.name !== debouncedName ||
        prevFilters.mobile !== debouncedMobile ||
        prevFilters.location !== debouncedLocation ||
        prevFilters.item !== debouncedItem
    ) {
        setPrevFilters({
            name: debouncedName,
            mobile: debouncedMobile,
            location: debouncedLocation,
            item: debouncedItem,
        });
    }

    useEffect(() => {
        async function loadReviews() {
            setLoading(true);
            const res = await fetchFilteredReviews({
                name: debouncedName,
                mobile: debouncedMobile,
                location: debouncedLocation,
                item: debouncedItem,
                page: SearchParamPageNumber,
                limit: 5 // Optional: adjustable items per page
            });

            if (res.success && res.data) {
                setReviews(res.data);
                setTotalPages(res.totalPages || 1);
            }
            setLoading(false);
        }

        loadReviews();
    }, [debouncedName, debouncedMobile, debouncedLocation, debouncedItem, SearchParamPageNumber]);

    return (
        <div className="min-h-screen bg-muted/20 p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">Customer Reviews</h1>
                    <p className="text-muted-foreground">View and filter customer feedback videos.</p>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-xl shadow-sm border">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-muted-foreground">NAME</label>
                        <InputGroup>
                            <InputGroupInput
                                placeholder="Filter by name..."
                                value={nameFilter}
                                onChange={(e) => setNameFilter(e.target.value)}
                            />
                            <InputGroupAddon><User className="h-4 w-4" /></InputGroupAddon>
                        </InputGroup>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-muted-foreground">MOBILE NUMBER</label>
                        <InputGroup>
                            <InputGroupInput
                                placeholder="Filter by mobile..."
                                value={mobileFilter}
                                onChange={(e) => setMobileFilter(e.target.value)}
                            />
                            <InputGroupAddon><Phone className="h-4 w-4" /></InputGroupAddon>
                        </InputGroup>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-muted-foreground">LOCATION (STORE)</label>
                        <Select
                            value={locationFilter || "all"}
                            onValueChange={(val) => setLocationFilter(val === "all" ? "" : val)}
                        >
                            <SelectTrigger className="w-full bg-white h-10">
                                <SelectValue placeholder="All Stores" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Stores</SelectItem>
                                {STORES.map((store) => (
                                    <SelectItem key={store.value} value={store.value}>
                                        {store.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-muted-foreground">PRODUCT ITEM</label>
                        <Select
                            value={itemFilter || "all"}
                            onValueChange={(val) => setItemFilter(val === "all" ? "" : val)}
                        >
                            <SelectTrigger className="w-full bg-white h-10">
                                <SelectValue placeholder="All Items" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Items</SelectItem>
                                {PRODUCT_ITEMS.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                                <tr>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">Customer</th>
                                    <th className="px-6 py-4">Contact</th>
                                    <th className="px-6 py-4">Store</th>
                                    <th className="px-6 py-4">Item(s)</th>
                                    <th className="px-6 py-4">Message</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4 text-center">Video</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {loading ? (
                                    <tr>
                                        <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                                            Loading reviews...
                                        </td>
                                    </tr>
                                ) : reviews.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                                            No reviews found matching the filters.
                                        </td>
                                    </tr>
                                ) : (
                                    reviews.map((review) => (
                                        <tr key={review.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 font-medium">#{review.id}</td>
                                            <td className="px-6 py-4">{review.fullName}</td>
                                            <td className="px-6 py-4">{review.contactNumber}</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    {review.selectStore}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {review.productItem?.map((item: string, idx: number) => (
                                                        <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 border">
                                                            {item}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 max-w-xs truncate" title={review.message ?? undefined}>
                                                {review.message || "-"}
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground">
                                                {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : "-"}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {review.reviewVideoLink ? (
                                                    <a
                                                        href={review.reviewVideoLink}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center justify-center p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-full transition-colors"
                                                        title="Watch Video"
                                                    >
                                                        <PlayCircle className="h-6 w-6" />
                                                    </a>
                                                ) : (
                                                    <span className="text-muted-foreground text-xs italic">No video</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination Controls */}
                {!loading && totalPages > 1 && (
                    <ReviewPagination page={SearchParamPageNumber} totalPages={totalPages} />
                )}

            </div>
        </div>
    );
}


function ReviewPagination({ page, totalPages }: { page: any, totalPages: any }) {
    const router = useRouter();
    return (
        <div className="flex justify-end pt-4">
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            // onClick={() => setPage((p: number) => Math.max(1, p - 1))}
                            onClick={() => router.push(`/admin/reviews?page=${page - 1}`)}
                            className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                    </PaginationItem>

                    {Array.from({ length: totalPages }).map((_, idx) => {
                        const pageNum = idx + 1;
                        return (
                            <PaginationItem key={pageNum}>
                                <PaginationLink
                                    isActive={page === pageNum}
                                    onClick={() => router.push(`/admin/reviews?page=${pageNum}`)}
                                    className="cursor-pointer"
                                >
                                    {pageNum}
                                </PaginationLink>
                            </PaginationItem>
                        );
                    })}

                    <PaginationItem>
                        <PaginationNext
                            onClick={() => router.push(`/admin/reviews?page=${page + 1}`)}
                            className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    )
}