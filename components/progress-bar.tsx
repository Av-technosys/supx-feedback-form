import { Progress } from "@/components/ui/progress"

export default function ProgressStep({ value }: { value: number }) {
    return (
        <div className="w-full max-w-xl mx-auto mb-8">
            <Progress value={value} className="h-2 bg-green-100 [&>div]:bg-primary" />
        </div>
    )
}