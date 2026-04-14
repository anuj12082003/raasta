"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Hotel } from "./ChatBox";
import { Star, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import axios from "axios";

export default function HotelCardItem({ hotel }: { hotel: Hotel }) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (hotel?.hotel_name) {
      getPlacePhoto();
    }
  }, [hotel]);

  const getPlacePhoto = async () => {
    try {
      const result = await axios.post("/api/geoapify-place-detail", {
        placeName: hotel.hotel_name,
      });

      setPhotoUrl(result.data.photoUrl || null);
    } catch (error) {
      console.error("Failed to load photo", error);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="relative w-full h-48">
        <Image
          src={photoUrl || "/placeholder.jpg"}
          alt={hotel?.hotel_name || "Hotel Image"}
          fill
          className="object-cover rounded-xl shadow mb-2"
        />
      </div>

      <h2 className="font-semibold text-lg">{hotel?.hotel_name}</h2>
      <h2 className="text-gray-500">{hotel?.hotel_address}</h2>

      <div className="flex justify-between items-center">
        <p className="flex gap-1 items-center text-green-600">
          <Wallet size={16} />
          {hotel?.price_per_night}
        </p>

        <p className="flex gap-1 items-center text-yellow-500">
          <Star size={16} />
          {hotel?.rating}
        </p>
      </div>

      <Button variant="outline" className="mt-1">
        View Detail
      </Button>

      <p className="line-clamp-2 text-gray-500">{hotel?.description}</p>
    </div>
  );
}
