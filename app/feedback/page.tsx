"use client"

import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
    User,
    Phone,
    Package,
    Store,
    ArrowRight,
    Play,
    Pause,
    StopCircle,
    RotateCcw,
    Send
} from "lucide-react"
import ProgressStep from "@/components/progress-bar"
import { useEffect, useRef, useState } from "react"
import { submitReviewAction } from "./action"
import { PRODUCT_ITEMS, STORES } from "@/constants/options"


export default function CustomerDetails() {
    const [showRecording, setShowRecording] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        contactNumber: "",
        productItem: [] as string[],
        selectStore: "",
        message: ""
    });

    return (
        <div className="min-h-screen bg-muted/40 px-4 py-20">
            <ProgressStep value={showRecording ? 66 : 33} />

            {
                !showRecording ? <FeedbackForm setShowRecording={setShowRecording} formData={formData} setFormData={setFormData} /> : <RecordFeedback formData={formData} />
            }
        </div>
    )
}


interface FormDataProps {
    fullName: string;
    contactNumber: string;
    productItem: string[];
    selectStore: string;
    message: string;
}

function FeedbackForm({
    setShowRecording,
    formData,
    setFormData
}: {
    setShowRecording: React.Dispatch<React.SetStateAction<boolean>>;
    formData: FormDataProps;
    setFormData: React.Dispatch<React.SetStateAction<FormDataProps>>;
}) {

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowRecording(true);
    };

    return (
        <div className="max-w-xl mx-auto">


            <h1 className="text-4xl font-bold mb-2">Customer Details</h1>
            <p className="text-muted-foreground mb-8">
                Help us improve by sharing a few details about your experience today.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>

                <div className="space-y-2">
                    <Label>FULL NAME</Label>
                    <InputGroup className=" ">
                        <InputGroupInput
                            placeholder="Full name"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                        <InputGroupAddon>
                            <User />
                        </InputGroupAddon>
                    </InputGroup>
                </div>

                <div className="space-y-2">
                    <Label>CONTACT NUMBER</Label>
                    <div className="relative">
                        <InputGroup className=" ">
                            <InputGroupInput
                                placeholder="+1 (555) 000-0000"
                                required
                                value={formData.contactNumber}
                                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                            />
                            <InputGroupAddon>
                                <Phone />
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>WHICH ITEM DID YOU TRY?</Label>
                    <div className="relative">
                        <Package className="absolute left-3 top-3 h-4 w-4 z-10" />
                        <Select required value={formData.productItem[0] || ""} onValueChange={(val) => setFormData({ ...formData, productItem: [val] })}>
                            <SelectTrigger className=" w-full pl-9 ">
                                <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                            <SelectContent>
                                {PRODUCT_ITEMS.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>SELECT STORE</Label>
                    <div className="relative">
                        <Store className="absolute left-3 top-3 h-4 w-4  z-10" />
                        <Select required value={formData.selectStore} onValueChange={(val) => setFormData({ ...formData, selectStore: val })}>
                            <SelectTrigger className=" w-full pl-9 ">
                                <SelectValue placeholder="Select a store" />
                            </SelectTrigger>
                            <SelectContent>
                                {STORES.map((store) => (
                                    <SelectItem key={store.value} value={store.value}>
                                        {store.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label>MESSAGE / COMMENTS</Label>
                        <span className="text-xs text-muted-foreground">OPTIONAL</span>
                    </div>
                    <Textarea
                        placeholder="Tell us more about your visit..."
                        className="min-h-[120px]"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                </div>

                <Button type="submit" className="w-full   text-white text-lg">
                    Start Recording
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                    © 2024 Feedback System Inc.
                </p>

            </form>
        </div>
    )
}

function RecordFeedback({ formData }: { formData: FormDataProps }) {

    const videoRef = useRef<HTMLVideoElement | null>(null)
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const streamRef = useRef<MediaStream | null>(null)

    const [recording, setRecording] = useState(false)
    const [paused, setPaused] = useState(false)
    const [videoURL, setVideoURL] = useState<string | null>(null)
    const [uploading, setUploading] = useState(false)

    const chunksRef = useRef<Blob[]>([])

    useEffect(() => {
        startCamera()

        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop())
            }
        }
    }, [])

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            })

            streamRef.current = stream

            if (videoRef.current) {
                videoRef.current.srcObject = stream
            }

            const mediaRecorder = new MediaRecorder(stream)
            mediaRecorderRef.current = mediaRecorder

            mediaRecorder.ondataavailable = (event) => {
                if (event.data && event.data.size > 0) {
                    chunksRef.current.push(event.data)
                }
            }

            mediaRecorder.onstop = () => {
                const mimeType = mediaRecorder.mimeType || "video/webm"
                const blob = new Blob(chunksRef.current, { type: mimeType })
                const url = URL.createObjectURL(blob)
                setVideoURL(url)
            }
        } catch (error) {
            console.error("Error accessing media devices.", error)
        }
    }

    const startRecording = () => {
        if (!mediaRecorderRef.current) return
        chunksRef.current = []
        mediaRecorderRef.current.start()
        setRecording(true)
        setPaused(false)
    }

    const pauseRecording = () => {
        if (!mediaRecorderRef.current) return
        mediaRecorderRef.current.pause()
        setPaused(true)
    }

    const resumeRecording = () => {
        if (!mediaRecorderRef.current) return
        mediaRecorderRef.current.resume()
        setPaused(false)
    }

    const stopRecording = () => {
        if (!mediaRecorderRef.current) return
        mediaRecorderRef.current.stop()
        setRecording(false)
        setPaused(false)
    }

    const reRecord = () => {
        if (videoURL) {
            URL.revokeObjectURL(videoURL)
        }
        setVideoURL(null)
        setRecording(false)
        setPaused(false)
        chunksRef.current = []
    }

    const submitVideo = async () => {
        if (!videoURL || chunksRef.current.length === 0) {
            alert("No video recorded to submit");
            return;
        }

        try {
            setUploading(true);
            const mimeType = mediaRecorderRef.current?.mimeType || "video/webm";
            const blob = new Blob(chunksRef.current, { type: mimeType });

            // Create a File from Blob
            const file = new File([blob], "feedback.webm", { type: mimeType });

            const videoFormData = new FormData();
            videoFormData.append("video", file);

            const response = await fetch("/api/upload/video", {
                method: "POST",
                body: videoFormData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Upload failed");
            }

            const dbRes = await submitReviewAction({
                ...formData,
                reviewVideoLink: data.url
            });

            if (!dbRes.success) {
                throw new Error(dbRes.error || "Failed to save review");
            }

            alert("Video & Review submitted successfully!");

            // Cleanup
            reRecord();

        } catch (error) {
            console.error("Submission error:", error);
            alert("Failed to submit video. Please try again.");
        } finally {
            setUploading(false);
        }
    }

    return (
        <div className="flex justify-center items-center bg-muted/40 p-4">

            <div className="w-full max-w-xl space-y-6">

                {/* video */}
                <div className="border rounded-xl overflow-hidden bg-black">

                    {!videoURL ? (
                        <video
                            key="live-camera"
                            ref={(el) => {
                                videoRef.current = el
                                if (el && streamRef.current && el.srcObject !== streamRef.current) {
                                    el.srcObject = streamRef.current
                                }
                            }}
                            autoPlay
                            muted
                            className="w-full h-[320px] object-cover"
                        />
                    ) : (
                        <video
                            key="recorded-video"
                            src={videoURL}
                            controls
                            className="w-full h-[320px] object-cover"
                        />
                    )}

                </div>

                {/* controls */}

                {!recording && !videoURL && (
                    <Button
                        className="w-full bg-green-700 hover:bg-green-800"
                        onClick={startRecording}
                    >
                        <Play className="mr-2 h-5 w-5" />
                        Start Recording
                    </Button>
                )}

                {recording && (
                    <div className="flex gap-3">

                        {!paused ? (
                            <Button
                                className="flex-1"
                                variant="secondary"
                                onClick={pauseRecording}
                            >
                                <Pause className="mr-2 h-5 w-5" />
                                Pause
                            </Button>
                        ) : (
                            <Button
                                className="flex-1"
                                variant="secondary"
                                onClick={resumeRecording}
                            >
                                <Play className="mr-2 h-5 w-5" />
                                Resume
                            </Button>
                        )}

                        <Button
                            className="flex-1"
                            variant="destructive"
                            onClick={stopRecording}
                        >
                            <StopCircle className="mr-2 h-5 w-5" />
                            Stop
                        </Button>

                    </div>
                )}

                {videoURL && (
                    <div className="flex gap-3">
                        <Button
                            className="flex-1"
                            variant="secondary"
                            onClick={reRecord}
                        >
                            <RotateCcw className="mr-2 h-5 w-5" />
                            Re-record
                        </Button>
                        <Button
                            className="flex-1 bg-green-700 hover:bg-green-800"
                            onClick={submitVideo}
                            disabled={uploading}
                        >
                            {uploading ? "Uploading..." : (
                                <>
                                    <Send className="mr-2 h-5 w-5" />
                                    Submit Feedback
                                </>
                            )}
                        </Button>
                    </div>
                )}

            </div>

        </div>
    )
}