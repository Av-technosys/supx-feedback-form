// "use client"

// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Play, Clock, Shield, HeartHandshake, MessageSquarePlus } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"

// export default function FeedbackPage() {
//   return (
//     <div className="min-h-screen bg-muted/30 px-4 py-10">
//       <div className="max-w-5xl mx-auto text-center space-y-8">

//         <div className="flex justify-center">
//           <div className="bg-secondary p-6 rounded-full">
//             <MessageSquarePlus className=" text-primary stroke-3" />
//           </div>
//         </div>

//         <h1 className="text-3xl md:text-5xl font-bold leading-tight">
//           Share your <span className="text-primary">30-second</span>
//           <br />
//           feedback and help us improve!
//         </h1>

//         <p className="text-muted-foreground max-w-xl mx-auto">
//           Your voice matters. It takes less than a minute to record a video
//           message and make our service better for everyone.
//         </p>

//         <Link href={"/feedback"}>
//           <Button className=" px-8 py-6 text-lg rounded-lg">
//             <Play className="mr-2 h-5 w-5" />
//             Start Feedback
//           </Button>
//         </Link>

//         <div className="flex flex-col sm:flex-row justify-center gap-8 pt-6">

//           <div className="flex flex-col items-center gap-2">
//             <div className="bg-secondary p-3 rounded-full">
//               <Clock className="text-primary w-5 h-5" />
//             </div>
//             <p className="text-sm font-medium">Fast & Easy</p>
//           </div>

//           <div className="flex flex-col items-center gap-2">
//             <div className="bg-secondary p-3 rounded-full">
//               <Shield className="text-primary w-5 h-5" />
//             </div>
//             <p className="text-sm font-medium">Private</p>
//           </div>

//           <div className="flex flex-col items-center gap-2">
//             <div className="bg-secondary p-3 rounded-full">
//               <HeartHandshake className="text-primary w-5 h-5" />
//             </div>
//             <p className="text-sm font-medium">Valued</p>
//           </div>

//         </div>

//         <div className="grid md:grid-cols-2 gap-6 pt-10">

//           <Card className="rounded-2xl overflow-hidden">
//             <Image
//               src="/feedback1.jpg"
//               width={600}
//               height={350}
//               alt="community"
//               className="w-full h-52 object-cover"
//             />
//             <CardContent className="text-left p-5">
//               <h3 className="font-semibold">
//                 Join 500+ users this week
//               </h3>
//               <p className="text-sm text-muted-foreground">
//                 Our community is growing thanks to you.
//               </p>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl overflow-hidden">
//             <Image
//               src="/feedback2.jpg"
//               width={600}
//               height={350}
//               alt="improve"
//               className="w-full h-52 object-cover"
//             />
//             <CardContent className="text-left p-5">
//               <h3 className="font-semibold">
//                 See how we improve
//               </h3>
//               <p className="text-sm text-muted-foreground">
//                 We listen and act on every single video.
//               </p>
//             </CardContent>
//           </Card>

//         </div>

//       </div>
//     </div>
//   )
// }

import Image from "next/image";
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
