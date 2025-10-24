/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Heart, X } from "lucide-react";
import ProfileCard from "./ProfileCard"; // Import your existing component
import { Button } from "@/components/ui/button";

const profiles = [
  {
    name: "Alex Mwila",
    age: 27,
    location: "Lusaka, Zambia",
    occupation: "Software Engineer",
    bio: "I love exploring new cities, coding cool stuff, and trying local cuisine. Let’s build something amazing together.",
    image:
      "https://images.unsplash.com/photo-1603415526960-f7e0328b3e3c?auto=format&fit=crop&w=800&q=80",
    interests: ["Tech", "Hiking", "Food", "Travel"],
  },
  {
    name: "Brian Zulu",
    age: 30,
    location: "Ndola, Zambia",
    occupation: "Fitness Coach",
    bio: "Gym rat 💪, foodie 🍔, and world traveler 🌍. Always chasing the next adventure — could that be you?",
    image:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=800&q=80",
    interests: ["Gym", "Photography", "Nature"],
  },
  {
    name: "Daniel Banda",
    age: 25,
    location: "Kitwe, Zambia",
    occupation: "Graphic Designer",
    bio: "Creative mind with a passion for design, music, and deep conversations. Let’s talk aesthetics and dreams.",
    image:
      "https://images.unsplash.com/photo-1590080875839-5e4e6c4a56cb?auto=format&fit=crop&w=800&q=80",
    interests: ["Design", "Music", "Movies"],
  },
];

export default function DatingDeck() {
  const [cards, setCards] = useState(profiles);

  const handleSwipe = (direction: "left" | "right") => {
    const newCards = [...cards];
    newCards.shift(); // remove current card
    setCards(newCards);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4 py-10">
      <div className="relative w-full max-w-sm h-[650px]">
        {cards.length > 0 ? (
          cards.map((profile, index) => (
            <SwipeCard
              key={profile.name}
              profile={profile}
              index={index}
              onSwipe={handleSwipe}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            No more profiles nearby 💔
          </div>
        )}
      </div>

      {/* Swipe Buttons */}
      {cards.length > 0 && (
        <div className="flex gap-6 mt-6">
          <Button
            size="icon"
            variant="outline"
            className="w-14 h-14 rounded-full border-2 hover:border-destructive text-destructive hover:bg-destructive/10 transition"
            onClick={() => handleSwipe("left")}
          >
            <X className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            className="w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition"
            onClick={() => handleSwipe("right")}
          >
            <Heart className="h-6 w-6" />
          </Button>
        </div>
      )}
    </div>
  );
}

function SwipeCard({
  profile,
  index,
  onSwipe,
}: {
  profile: any;
  index: number;
  onSwipe: (direction: "left" | "right") => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 150) {
      onSwipe("right");
    } else if (info.offset.x < -150) {
      onSwipe("left");
    }
  };

  return (
    <motion.div
      drag="x"
      style={{ x, rotate, opacity, zIndex: 100 - index }}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full"
      initial={{ scale: 1 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="overflow-y-auto max-h-[650px] rounded-3xl scrollbar-hide">
        <ProfileCard {...profile} />
      </div>
    </motion.div>
  );
}
