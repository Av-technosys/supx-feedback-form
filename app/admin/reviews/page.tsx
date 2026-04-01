import { Suspense } from "react";
import AdminReviewsPage from "./adminReviews";


export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminReviewsPage />
    </Suspense>
  );
}