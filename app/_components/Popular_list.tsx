"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function Popular_list() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-20">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        popular destinations to visit
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

const DummyContent = () => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700 dark:text-neutral-200">
                The first rule of Apple club is that you boast about Apple club.
              </span>{" "}
              Keep a journal, quickly jot down a grocery list, and take amazing
              class notes. Want to convert those notes to text? No problem.
              Langotiya jeetu ka mara hua yaar is ready to capture every
              thought.
            </p>
            <img
              src="https://assets.aceternity.com/macbook.png"
              alt="Macbook mockup from Aceternity UI"
              height="500"
              width="500"
              className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
            />
          </div>
        );
      })}
    </>
  );
};
const data = [
  {
    category: "Beach",
    title: "Relax at the beautiful beaches of Goa.",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=3500&auto=format&fit=crop",
    content: <DummyContent />,
  },
  {
    category: "Hill Station",
    title: "Experience the serenity of Manali.",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=3500&auto=format&fit=crop",
    content: <DummyContent />,
  },
  {
    category: "Heritage",
    title: "Discover the royal heritage of Jaipur.",
    src: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=3500&auto=format&fit=crop",
    content: <DummyContent />,
  },
  {
    category: "Adventure",
    title: "Feel the thrill in the valleys of Ladakh.",
    src: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=3500&auto=format&fit=crop",
    content: <DummyContent />,
  },
  {
    category: "Nature",
    title: "Explore the lush greenery of Kerala.",
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=3500&auto=format&fit=crop",
    content: <DummyContent />,
  },
  {
    category: "City Life",
    title: "Witness the vibrant culture of Mumbai.",
    src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=3500&auto=format&fit=crop",
    content: <DummyContent />,
  },
];


export default Popular_list;