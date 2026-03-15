import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLandingPage() {
    return (
        <div className="min-h-screen bg-muted/20 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <ClipboardList className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage and review all customer feedback submissions efficiently from your workspace.</p>
                </div>

                <div className="pt-4">
                    <Link href="/admin/reviews" passHref>
                        <Button className="w-full h-12 text-md">
                            Go to Video Reviews
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
