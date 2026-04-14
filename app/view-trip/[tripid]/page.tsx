"use client"
import GloabalMap from "@/app/create-new-trip/_components/GlobalMap";
import Itinerary from "@/app/create-new-trip/_components/Itinerary";
import { Trip } from "@/app/my-trips/page";
import { useTripDetail, useUserDetail } from "@/app/provider";
import { api } from "@/convex/_generated/api";
import { useConvex } from "convex/react";
import { useParams } from "next/navigation";
import React, { use, useEffect, useState } from "react";

function ViewTrip(){
    const {tripid}=useParams();
    const {userDetails,setUserDetails}=useUserDetail();
    //@ts-ignore
    const {tripDetailInfo,setTripDetailInfo}=useTripDetail();
    const convex=useConvex();
    const [tripData,setTripData]=useState<Trip>();
    useEffect(()=>{
        userDetails &&GetTrip();
    },[userDetails])
    const GetTrip=async()=>{
        const result=await convex.query(api.TripDetails.GetTripById,{
            uid:userDetails?.id,
            tripId:tripid+'',
        });
        setTripData(result);
        setTripDetailInfo(result?.tripDetail);
    }
    return(
        <div className="grid grid-cols-5">
            <div className="col-span-3">
                <Itinerary/>
            </div>
            <div className="col-span-2">
                <GloabalMap/>
            </div>
        </div>
    )
}

export default ViewTrip;