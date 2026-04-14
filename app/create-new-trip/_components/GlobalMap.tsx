"use client";

import React, { useEffect, useRef } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import mapboxgl from "mapbox-gl";
import { useTripDetail } from "@/app/provider";
import { Activity, Itinerary } from "./ChatBox";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAP_BOX_API_KEY!;

function GlobalMap() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  // @ts-ignore
  const { tripDetailInfo } = useTripDetail();

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [-74.5, 40],
      zoom: 1.7,
      projection: "globe",
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 🔹 Add markers when itinerary changes
  useEffect(() => {
    if (!mapRef.current || !tripDetailInfo?.itinerary) return;

    tripDetailInfo.itinerary.forEach((itinerary: Itinerary) => {
      itinerary.activities.forEach((activity: Activity) => {
        new mapboxgl.Marker({ color: "red" })
          .setLngLat([
            activity.geo_coordinates.longitude,
            activity.geo_coordinates.latitude,
          ])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setText(activity.place_name)
          )
          .addTo(mapRef.current!);
      });
    });
  }, [tripDetailInfo]);

  return (
    <div
      ref={mapContainerRef}
      style={{ width: "95%", height: "85vh", borderRadius: "20px" }}
    />
  );
}

export default GlobalMap;
