"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  User,
  Phone,
  Store,
  Play,
  Pause,
  StopCircle,
  Send,
  ShoppingBag,
  Info,
  RotateCcwIcon,
} from "lucide-react";
import { use, useEffect, useRef, useState } from "react";
import { submitReviewAction } from "./action";
import { PRODUCT_ITEMS, STORES } from "@/constants/options";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

export default function CustomerDetails() {
  const [showRecording, setShowRecording] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    contactNumber: "",
    productItem: [] as string[],
    selectStore: "",
    message: "",
  });

  return (
    <div className="min-h-screen bg-muted/40 px-4 ">
      {/* <ProgressStep value={showRecording ? 66 : 33} /> */}

      {!showRecording ? (
        <FeedbackForm
          setShowRecording={setShowRecording}
          formData={formData}
          setFormData={setFormData}
        />
      ) : (
        <RecordFeedback formData={formData} />
      )}
    </div>
  );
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
  setFormData,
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

    <div
      className="w-full min-h-screen bg-cover bg-top px-4 md:px-10 py-10 flex flex-col items-center "
      style={{ backgroundImage: "url('/form-background1.png')" }}
    >
      {/* ===== TOP SECTION ===== */}
      <div className="w-full max-w-3xl relative flex flex-col items-center">
        {/* Logo */}
        <div className="absolute left-0 top-[-30%]">
          <img src="/logo.png" alt="logo" className="w-12 md:w-14" />
        </div>

        {/* Progress Bar */}
        <div className="w-[70%] md:w-[50%] h-1 bg-gray-300 rounded-full overflow-hidden mb-4">
          <div className="w-[70%] h-full bg-green-700 transition-all duration-500"></div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">
          Customers Details
        </h1>

        <p className="text-center text-sm text-gray-600 max-w-md mt-1">
          Help us improve by sharing a few details about your experience today.
        </p>
      </div>

      {/* ===== CARD ===== */}
      <div className="w-full max-w-xl mt-14">
        {/* Outer border effect */}
        <div>
          {/* Inner card */}
          <div className=" p-6 md:p-10">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <Label className="text-xs tracking-wide text-gray-700">
                  FULL NAME
                </Label>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    placeholder="Jane Doe"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="pl-10 bg-white/80 rounded-xl h-12"
                  />
                </div>
              </div>

              {/* CONTACT NUMBER */}
              <div className="space-y-1">
                <Label className="text-xs tracking-wide text-gray-700">
                  CONTACT NUMBER
                </Label>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    placeholder="+1 (555) 000-0000"
                    required
                    value={formData.contactNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contactNumber: e.target.value,
                      })
                    }
                    className="pl-10 bg-white/80 rounded-xl h-12"
                  />
                </div>
              </div>

              {/* ITEM */}
              <div className="space-y-1">
                <Label className="text-xs tracking-wide text-gray-700">
                  WHICH ITEM DID YOU TRY?
                </Label>

                <div className="relative">
                  <ShoppingBag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 z-10" />

                  <Select
                    required
                    value={formData.productItem[0] || ""}
                    onValueChange={(val) =>
                      setFormData({ ...formData, productItem: [val] })
                    }
                  >
                    <SelectTrigger className="pl-10 w-full bg-white/80 rounded-xl h-12">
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

              {/* STORE */}
              <div className="space-y-1">
                <Label className="text-xs tracking-wide text-gray-700">
                  SELECT STORE
                </Label>

                <div className="relative">
                  <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 z-10" />

                  <Select
                    required
                    value={formData.selectStore}
                    onValueChange={(val) =>
                      setFormData({ ...formData, selectStore: val })
                    }
                  >
                    <SelectTrigger className="pl-10 w-full bg-white/80 rounded-xl h-12">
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

              {/* MESSAGE */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <Label className="text-xs tracking-wide text-gray-700">
                    MESSAGE / COMMENTS
                  </Label>
                  <span className="text-xs text-gray-500">OPTIONAL</span>
                </div>

                <Textarea
                  placeholder="Tell us more about your visit..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="bg-white/80 rounded-xl min-h-[100px]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-xl font-semibold transition"
              >
                Start Recording →
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecordFeedback({ formData }: { formData: FormDataProps }) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false);
  const [videoURL, setVideoURL] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const mimeType = mediaRecorder.mimeType || "video/webm";
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(blob);
        setVideoURL(url);
      };
    } catch (error) {
      console.error("Error accessing media devices.", error);
    }
  };

  const startRecording = () => {
    if (!mediaRecorderRef.current) return;
    chunksRef.current = [];
    mediaRecorderRef.current.start();
    setRecording(true);
    setPaused(false);
  };

  const pauseRecording = () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.pause();
    setPaused(true);
  };

  const resumeRecording = () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.resume();
    setPaused(false);
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.stop();
    setRecording(false);
    setPaused(false);
  };

  const reRecord = () => {
    if (videoURL) {
      URL.revokeObjectURL(videoURL);
    }
    setVideoURL(null);
    setRecording(false);
    setPaused(false);
    chunksRef.current = [];
  };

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
        reviewVideoLink: data.url,
      });

      if (!dbRes.success) {
        throw new Error(dbRes.error || "Failed to save review");
      }
      router.push("/submission-form");

      // Cleanup
      reRecord();
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to submit video. Please try again.");
    } finally {
      setUploading(false);
    }
  };
  return (
    <div
      className="w-full min-h-screen bg-cover bg-bottom flex flex-col items-center px-4 py-10"
      style={{ backgroundImage: "url('/vedio-feedback.png')" }}
    >
      {/* ===== TOP SECTION ===== */}
      <div className="w-full max-w-3xl flex flex-col items-center relative">
        {/* Logo */}
        <div className="absolute left-0 top-[-30%]">
          <img src="/logo.png" alt="logo" className="w-12 md:w-14" />
        </div>

        {/* Progress */}
        <div className="w-[70%] md:w-[50%] h-1 bg-gray-300 rounded-full overflow-hidden mb-4">
          <div className="w-[90%] h-full bg-green-700"></div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">
          Share your experience
        </h1>

        <p className="text-center text-sm text-gray-600 mt-1">
          Please record a short video clip (up to 30 seconds)
        </p>
      </div>

      {/* ===== MOBILE CAMERA SECTION ===== */}
      <div className=" absolute top-[20%] flex justify-center items-center">
        {/* Mobile Frame */}
        <div className="relative w-[260px] h-[520px] overflow-hidden bg-black rounded-[40px] p-2 shadow-2xl">
          {!videoURL ? (
            <video
              key="live-camera"
              ref={(el) => {
                videoRef.current = el;
                if (
                  el &&
                  streamRef.current &&
                  el.srcObject !== streamRef.current
                ) {
                  el.srcObject = streamRef.current;
                }
              }}
              autoPlay
              muted
              className="w-full h-full object-contain"
            />
          ) : (
            <video
              key="recorded-video"
              src={videoURL}
              controls
              className="w-full h-full object-contain"
            />
          )}

          {!recording && !videoURL && (
            <Button
              onClick={startRecording}
              className="w-12 h-12 z-10 absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full bg-red-600 border-4 border-white shadow-xl flex items-center justify-center"
            >
              
            </Button>
          )}

          {recording && (
            <div className="flex items-center justify-center gap-5  z-10 absolute bottom-10 left-0 right-0 ">
              {!paused ? (
                <Button
                 
                  variant="secondary"
                  onClick={pauseRecording}
                >
                  <Pause className="mr-2 h-5 w-5" />
                  Pause
                </Button>
              ) : (
                <Button
                  
                  variant="secondary"
                  onClick={resumeRecording}
                >
                  <Play className=" h-5 w-5" />
                  Resume
                </Button>
              )}

              <Button
               
                variant="outline"
                onClick={stopRecording}
                className="text-red-500"
              >
                <StopCircle className=" h-5 w-5 " />
                Stop
              </Button>
            </div>
          )}

          {/* REC badge */}
          {recording && (
            <div className="absolute top-6 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
              ● REC
            </div>
          )}

          {/* Bottom Controls */}
         {
          videoURL && (
             <div className={`absolute bottom-[15%] flex items-center justify-center gap-6 `}>
            {/* Re-record */}
            <button
              onClick={reRecord}
              className="w-11 h-11 rounded-full bg-black text-white backdrop-blur flex items-center justify-center shadow"
            >
              <RotateCcwIcon />
            </button>
          </div>
          )
         }
        </div>
      </div>

      <div className="absolute bottom-5 left-[50%] transform -translate-x-1/2 flex flex-col items-center w-full max-w-md px-4 py-6">
      
         <Button
              className="mt-8 bg-[#184E12] text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2"
              onClick={submitVideo}
              disabled={uploading}
            >
              {uploading ? (
                "Uploading..."
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Submit Feedback
                </>
              )}
            </Button>

        {/* Note */}
        <p className="text-xs text-gray-500 mt-2">
          Your video will be automatically saved after 30 seconds
        </p>

        {/* ===== INSTRUCTION BOX ===== */}
        <div className="mt-6 max-w-md bg-transparent border border-green-200 rounded-xl p-4 text-sm text-gray-700">
          <div className="font-semibold flex items-center gap-2  text-green-700 mb-1">
            <Info /> Instructions
          </div>
          <p>
            Please describe your experience with the new dashboard layout.
            Mention any specific areas that were difficult to navigate. You have
            up to 60 seconds, but 30 seconds is recommended.
          </p>
        </div>
      </div>
    </div>
  );
}
