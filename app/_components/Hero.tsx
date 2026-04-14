"use client";
import { Button } from "@/components/ui/button";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@clerk/nextjs";
import { ArrowDown, Globe2, Landmark, Plane, Send } from "lucide-react";
import { useRouter } from "next/navigation";

import React from "react";

export const suggestions = [
  {
    title: "Create New Trip",
    icon: Globe2,
    color: "text-blue-400",
  },
  {
    title: "Inspire me where to go",
    icon: Plane,
    color: "text-green-500",
  },
  {
    title: "Discover Hidden Gems",
    icon: Landmark,
    color: "text-orange-500",
  },
  {
    title: "Adventure Destination",
    icon: Globe2,
    color: "text-yellow-600",
  },
];

function Hero() {

  const {user}=useUser();
  const router=useRouter();
  const onSend=()=>{
    if(!user){
      router.push('/sign-in');
      return;
    }
    //navigate to home screeen
    router.push('/create-new-trip');
  }

  return (
    <div className="mt-24 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full text-center">

        {/* Heading */}
        <h1 className="text-2xl md:text-5xl font-bold leading-tight">
          Hey, I'm your personal Trip Planner{" "}
          <span className="text-primary">Raasta</span>
        </h1>
        <p className="text-lg text-muted-foreground mt-3">
          Tell me what you want and I’ll handle the rest.
        </p>

        {/* Input Box */}
        <div className="mt-8">
          <div className="border rounded-2xl p-4 relative">
            <Textarea
              placeholder="Create a trip from Paris to New York"
              className="w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none"
            />
            <Button size="icon" className="absolute bottom-6 right-6" onClick={()=>onSend()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          {suggestions.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2 border rounded-full px-4 py-2 cursor-pointer
                           transition-all hover:bg-primary hover:text-white group"
              >
                <Icon className={`h-5 w-5 ${item.color} group-hover:text-white`} />
                <h2 className="text-sm">{item.title}</h2>
              </div>
            );
          })}
        </div>

        {/* Video */}
        <div className="flex items-center justify-center flex-col mt-14">
          <h2 className="mb-6 flex gap-2 text-center items-center">
            Not sure where to start? <strong>See how it works</strong>
            <ArrowDown />
          </h2>

          <HeroVideoDialog
            className="block dark:hidden"
            animationStyle="from-center"
            videoSrc="https://www.example.com/dummy-video"
            thumbnailSrc="https://www.example.com/dummy-thumbnail.png"
            thumbnailAlt="How Raasta works"
          />
        </div>

      </div>
    </div>
  );
}

export default Hero;
