'use client';
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/ui/timeline";
import { Clock, ExternalLink, Star, Ticket, Timer, Wallet } from "lucide-react";
import { div } from "motion/react-client";
import Link from "next/link";
import React, { useEffect } from "react";
import HotelCardItem from "./HotelCardItem";
import PlaceCardItem from "./PlaceCardItem";
import { useTripDetail } from "@/app/provider";
import type { Hotel } from "@/app/create-new-trip/_components/ChatBox";
import type { Itinerary } from "@/app/create-new-trip/_components/ChatBox";

const TRIP_DATA={
    
  
    "origin": "Mumbai",
    "destination": "Delhi",
    "duration": "5 Days",
    "budget": "₹45,000",
    "group_size": "4",

    "hotels": [
      {
        "hotel_name": "Hotel The Royal Plaza",
        "hotel_address": "19, Ashoka Road, Connaught Place, New Delhi",
        "price_per_night": "₹6,500",
        "hotel_image_url": "https://example.com/hotel-delhi.jpg",
        "geo_coordinates": {
          "latitude": 28.6289,
          "longitude": 77.2195
        },
        "rating": 4.3,
        "description": "A premium hotel located near major tourist attractions and shopping areas."
      }
    ],

    "itinerary": [
      {
        "day": 1,
        "day_plan": "Arrival in Delhi and local sightseeing",
        "best_time_to_visit_day": "Morning",
        "activities": [
          {
            "place_name": "India Gate",
            "place_details": "A war memorial dedicated to Indian soldiers.",
            "place_image_url": "https://example.com/india-gate.jpg",
            "geo_coordinates": {
              "latitude": 28.6129,
              "longitude": 77.2295
            },
            "place_address": "Rajpath, New Delhi",
            "ticket_pricing": "Free",
            "time_travel_each_location": "30 minutes",
            "best_time_to_visit": "Evening"
          }
        ]
      },

      {
        "day": 2,
        "day_plan": "Historical monuments tour",
        "best_time_to_visit_day": "Morning",
        "activities": [
          {
            "place_name": "Red Fort",
            "place_details": "A UNESCO World Heritage Site built by Mughal Emperor Shah Jahan.",
            "place_image_url": "https://example.com/red-fort.jpg",
            "geo_coordinates": {
              "latitude": 28.6562,
              "longitude": 77.2410
            },
            "place_address": "Netaji Subhash Marg, Chandni Chowk",
            "ticket_pricing": "₹35",
            "time_travel_each_location": "45 minutes",
            "best_time_to_visit": "Morning"
          }
        ]
      },

      {
        "day": 3,
        "day_plan": "Cultural and shopping experience",
        "best_time_to_visit_day": "Afternoon",
        "activities": [
          {
            "place_name": "Chandni Chowk",
            "place_details": "One of the oldest and busiest markets in Delhi.",
            "place_image_url": "https://example.com/chandni-chowk.jpg",
            "geo_coordinates": {
              "latitude": 28.6506,
              "longitude": 77.2303
            },
            "place_address": "Old Delhi",
            "ticket_pricing": "Free",
            "time_travel_each_location": "20 minutes",
            "best_time_to_visit": "Evening"
          }
        ]
      }
    ]
  }


function Itinerary(){
  //@ts-ignore
   const {tripDetailInfo,setTripDetailInfo}=useTripDetail();
   const [tripData,setTripData]=React.useState<any>(null);
   useEffect(()=>{
    tripDetailInfo && setTripData(tripDetailInfo);
   },[tripDetailInfo]);

  const data =tripData? [
    {
      title: "Recommended Hotels",
      content: (
        
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
  {tripData?.hotels.map((hotel: Hotel, index: number) => (
    <HotelCardItem key={index} hotel={hotel} />
  ))}
</div>
      ),
    },
    
    ...tripData?.itinerary.map((dayData:Itinerary)=>({
        title:`Day ${dayData?.day}`,
        content:(
            <div >
                <p>Best time :{dayData?.best_time_to_visit_day}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dayData?.activities.map((activity,index)=>(
                   <PlaceCardItem activity={activity} />
                ))}
                </div>
            </div>
        )
    }))
  ]:[];
  return (
    <div className="relative w-full overflow-auto h-[85vh]">
      {tripData && <Timeline data={data} tripData={tripData} />}
    </div>  
  );
}


export default Itinerary;