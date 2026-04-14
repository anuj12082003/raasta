"use client";
import React, { useEffect } from "react";
import ChatBox from "./_components/ChatBox";
import Itinerary from "./_components/Itinerary";
import { useTripDetail } from "../provider";
import GloabalMap from "./_components/GlobalMap";
import { Button } from "@/components/ui/button";
import { Globe2, Plane } from "lucide-react";

function CreateNewTrip() {
  //@ts-ignore
  const {tripDetailInfo,setTripDetailInfo} = useTripDetail();
  const [activeIndex,setActiveIndex]=React.useState(0);
  useEffect(()=>{
    setTripDetailInfo(null);
  })
  return (
   
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-10">
      <div className="md:col-span-1">
        <ChatBox />
      </div>

      <div className="md:col-span-2 relative">
       {activeIndex==0 ?<Itinerary />:<GloabalMap/>}
       <Button size={'lg'} className="absolute bottom-10 left-[50%]" onClick={()=>setActiveIndex(activeIndex==0?1:0)}>{activeIndex==0 ? <Plane /> : <Globe2 />}</Button>
      </div>
    </div>
  );
}

export default CreateNewTrip;
