"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { Loader, Send } from "lucide-react";
import EmptyBoxState from "./EmptyBoxState";
import GroupSizeUi from "./GroupSizeUi";
import BudgetUi from "./BudgetUi";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTripDetail, useUserDetail } from "@/app/provider";
import { v4 as uuidv4 } from "uuid";

/* ---------------- TYPES ---------------- */

type Message = {
  role: "user" | "assistant";
  content: string;
  ui?: string;
};

export type TripInfo = {
  budget: string;
  destination: string;
  duration: string;
  group_size: string;
  origin: string;
  hotels: Hotel[];
  itinerary: Itinerary[];
};

export type Itinerary = {
  day: number;
  day_plan: string;
  best_time_to_visit_day: string;
  activities: Activity[];
};

export type Activity = {
  place_name: string;
  place_details: string;
  place_image_url: string;
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  place_address: string;
  ticket_pricing: string;
  time_travel_each_location: string;
  best_time_to_visit: string;
};

export type Hotel = {
  hotel_name: string;
  hotel_address: string;
  price_per_night: string;
  hotel_image_url: string;
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  rating: number;
  description: string;
};

/* ---------------- COMPONENT ---------------- */

function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [isFinal, setIsFinal] = useState(false);
  const [tripDetail, setTripDetail] = useState<TripInfo | null>(null);

const SaveTripDetail = useMutation(api.TripDetails.CreateTripDetails);
//@ts-ignore
  const {tripDetailInfo,setTripDetailInfo}=useTripDetail();

  const { userDetail } = useUserDetail();

  /* ---------------- SEND MESSAGE ---------------- */

  const onSend = async (value?: string) => {
    const input = value ?? userInput;
    if (!input.trim() || loading) return;

    setLoading(true);

    const newMsg: Message = {
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setUserInput("");

    try {
      const result = await axios.post("/api/aimodel", {
        messages: updatedMessages,
        isFinal,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: result.data.resp,
          ui: result.data.ui,
        },
      ]);

      // Save trip only once
      if (isFinal && !tripDetail) {
        setTripDetail(result.data.trip_plan);
        setTripDetailInfo(result.data.trip_plan);
        setIsFinal(false);

        await SaveTripDetail({
          tripDetail: result.data.trip_plan,
          tripId: uuidv4(),
          uid: userDetail?._id,
        });
      }
    } catch (error: any) {
      console.error("CHAT SEND ERROR 👉", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.response?.data?.error ||
            "Failed to get response from AI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- RENDER UI BLOCKS ---------------- */

  const RenderGenerativeUi = (ui?: string) => {
    if (ui === "budget") {
      return (
        <BudgetUi
          onSelectedOption={(v: string) => onSend(v)}
        />
      );
    }

    if (ui === "groupSize") {
      return (
        <GroupSizeUi
          onSelectedOption={(v: string) => onSend(v)}
        />
      );
    }

    return null;
  };

  /* ---------------- FINAL TRIGGER ---------------- */

  useEffect(() => {
    const lastMsg = messages[messages.length - 1];
    if (lastMsg?.ui === "final") {
      setIsFinal(true);
      setUserInput("finalize trip");
    }
  }, [messages]);

  useEffect(() => {
    if (isFinal) {
      onSend("finalize trip");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFinal]);

  /* ---------------- UI ---------------- */

  return (
    <div className="h-[85vh] flex flex-col border shadow rounded-2xl p-5">
      {messages.length === 0 && (
        <EmptyBoxState
          onSelectOption={(v: string) => onSend(v)}
        />
      )}

      <section className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, index) =>
          msg.role === "user" ? (
            <div className="flex justify-end mt-2" key={index}>
              <div className="max-w-lg bg-primary text-white px-4 py-2 rounded-lg">
                {msg.content}
              </div>
            </div>
          ) : (
            <div className="flex justify-start mt-2" key={index}>
              <div className="max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg">
                {msg.content}
                {RenderGenerativeUi(msg.ui)}
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex justify-start mt-2">
            <div className="max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg">
              <Loader className="animate-spin" />
            </div>
          </div>
        )}
      </section>

      <section>
        <div className="border rounded-2xl p-4 relative">
          <Textarea
            value={userInput}
            placeholder="Start typing..."
            className="w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none"
            onChange={(e) => setUserInput(e.target.value)}
          />
          <Button
            size="icon"
            className="absolute bottom-6 right-6"
            onClick={() => onSend()}
            disabled={loading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}

export default ChatBox;
