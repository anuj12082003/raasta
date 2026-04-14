"use client";
import React, { useEffect, useState } from "react";
import { Activity } from "./ChatBox";
import { Clock, ExternalLink, Ticket, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";
import Image from "next/image";

type Props = {
  activity: Activity;
};

function PlaceCardItem({ activity }: Props) {
      const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    
      useEffect(() => {
        if (activity?.place_name) {
          getPlacePhoto();
        }
      }, [activity]);
    
      const getPlacePhoto = async () => {
        try {
          const result = await axios.post("/api/geoapify-place-detail", {
            placeName: activity.place_name,
          });
    
          setPhotoUrl(result.data.photoUrl || null);
        } catch (error) {
          console.error("Failed to load photo", error);
        }
      };
  const mapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    activity?.place_name
  )}`;

  return (
    <div className="flex flex-col gap-1">
      <div className="relative w-full h-48">
  {photoUrl && (
    <Image
      src={photoUrl}
      alt={activity?.place_name || "Place Image"}
      fill
      className="object-cover rounded-xl shadow mb-2"
    />
  )}
</div>


      <h2 className="font-semibold text-lg">
        {activity?.place_name}
      </h2>

      <p className="text-gray-500 line-clamp-2">
        {activity?.place_details}
      </p>

      <p className="flex items-center gap-2 text-blue-500 line-clamp-1">
        <Ticket size={16} />
        {activity?.ticket_pricing}
      </p>

      <p className="flex items-center gap-2 text-orange-500">
        <Clock size={16} />
        {activity?.time_travel_each_location}
      </p>

      <p className="flex items-center gap-2 text-green-500">
        <Timer size={16} />
        {activity?.best_time_to_visit}
      </p>

      <Link href={mapUrl} target="_blank">
        <Button
          size="sm"
          variant="outline"
          className="w-full mt-2 flex gap-2"
        >
          <ExternalLink size={16} />
          View on Map
        </Button>
      </Link>
    </div>
  );
}

export default PlaceCardItem;
