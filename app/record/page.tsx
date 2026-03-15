"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, StopCircle, Send, RotateCcw } from "lucide-react"

export default function RecordFeedback() {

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

            const formData = new FormData();
            formData.append("video", file);

            const response = await fetch("/api/upload/video", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Upload failed");
            }

            alert("Video submitted successfully! URL: " + data.url);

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
        <div className="min-h-screen flex justify-center items-center bg-muted/40 p-4">

            <div className="w-full max-w-xl space-y-6">

                <Progress value={50} className="h-2 [&>div]:bg-green-600" />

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