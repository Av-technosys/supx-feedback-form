"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function FeedbackSuccess() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/40 px-4">

            <Card className="w-full max-w-md overflow-hidden shadow-lg rounded-2xl p-0 border-none">

                <div className="bg-secondary flex justify-center items-center py-10">
                    <div className="bg-secondary p-5 rounded-full">
                        <CheckCircle2 className="text-primary w-12 h-12" />
                    </div>
                </div>

                <CardContent className="text-center space-y-6 py-10">

                    <h1 className="text-3xl font-bold">
                        Thank you for your feedback!
                    </h1>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                        We appreciate your time and input. Your response helps us improve
                        our services for everyone.
                    </p>

                    <div className="space-y-2 text-left">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Submission Complete</span>
                            <span className="text-muted-foreground">100%</span>
                        </div>

                        <Progress
                            value={100}
                            className="h-2 [&>div]:bg-green-600"
                        />
                    </div>

                    <p className="text-sm text-muted-foreground">
                        Redirecting to welcome screen shortly...
                    </p>

                    <Link href={"/"}>
                        <Button className=" px-6 py-5 rounded-lg">
                            Back to Home Now
                        </Button>
                    </Link>

                </CardContent>

            </Card>

            <p className="absolute bottom-6 text-xs text-muted-foreground">
                © 2024 Feedback Inc. All rights reserved.
            </p>

        </div>
    )
}