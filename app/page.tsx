import { Button } from "@/components/ui/button";
import { Video } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <div className="relative w-full h-screen bg-[url('/home-background.png')] bg-cover ">
      <div className="w-full max-w-lg mx-auto absolute top-[10%] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center gap-5">
        <div className="w-32 h-32 ">
          <img
            src="/logo.png"
            alt="logo"
            // fill
            className="w-full h-full object-cover "
          />
        </div>
        <div className="text-center flex flex-col items-center justify-center gap-3">
          <p className="text-4xl font-bold">
            Share your feedback and <br /> help us improve!
          </p>
          <p className="text-[#475569] text-base">
            “Your voice matters to us. Record a quick video message in under a
            minute and help us improve our service, enhance your experience, and
            make SoupX better for everyone.”
          </p>
        </div>

        <Button
          className="bg-[#184E12] w-4/5 flex items-center  text-white text-lg"
          size="lg"
        >
          <Link className="flex gap-2 items-center justify-center" href={"/feedback"}>
            <Video size={32} /> Share Your Experience
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default Page;
