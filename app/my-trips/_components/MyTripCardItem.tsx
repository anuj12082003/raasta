"use client";

import React, { useEffect, useState } from "react";
import { Trip } from "../page";
import Image from "next/image";
import axios from "axios";
import Link from "next/link";
type props={
    trip:Trip
}
function MyTripCardItem({trip}:props){
     const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    
      useEffect(() => {
        if (trip ) {
          getPlacePhoto();
        }
      }, [trip]);
    
      const getPlacePhoto = async () => {
        try {
          const result = await axios.post("/api/geoapify-place-detail", {
            placeName: trip?.tripDetail?.itinerary[0]?.activities[0].place_name,
          });
    
          setPhotoUrl(result.data.photoUrl || null);
        } catch (error) {
          console.error("Failed to load photo", error);
        }
      };
  const mapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    trip?.tripDetail?.itinerary[0]?.activities[0].place_name
  )}`;
    return(
        <Link href={'/view-trip/'+trip?.tripId} className="p-5 shadow rounded-2xl">
                        <Image src={photoUrl || '/placeholder.jpg'} alt={trip.tripId}  width={400} height={400}
                        className="rounded-xl object-cover w-full h-[270px]"/>
                        <h2 className="flex gap-2 font-semibold mt-2">{trip?.tripDetail?.destination}</h2>
                        <h2 className="mt-2 text-gray-500">{trip?.tripDetail?.duration} Trip with {trip?.tripDetail?.budget}</h2>
                    </Link>
    )
}

export default MyTripCardItem;