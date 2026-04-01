"use client";

import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  return (
    <>
      <div
        className="w-full relative min-h-screen bg-cover bg-bottom flex flex-col items-center px-4 py-10"
        style={{ backgroundImage: "url('/submission-form.png')" }}
      >
        <div className="w-full max-w-sm absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2  text-center space-y-2">
        
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
            Submission Complete
          </h1>
          <span className="text-gray-500 font-medium">100%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
          <div className="w-full h-full bg-green-800 rounded-full"></div>
        </div>

        {/* Message */}
        <p className="text-gray-500 text-sm md:text-base">
          Redirecting to welcome screen shortly...
        </p>

        {/* Button */}
        <button onClick={()=> router.push("/")} className="w-full bg-green-900 hover:bg-green-800 text-white py-4 rounded-2xl text-lg font-semibold shadow-lg transition">
          Back to Home
        </button>

      </div>
      </div>
    </>
  );
};

export default Page;
