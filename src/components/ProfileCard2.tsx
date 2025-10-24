/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, X, Info, Star } from "lucide-react";
import ProfileNavigation from "./profile/ProfileNav";

const profiles = [
  {
    id: 1,
    name: "Alex Mwila",
    age: 27,
    location: "Lusaka, Zambia",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop",
    bio: "I love adventure, long drives, and good conversations. Looking for someone who enjoys exploring and laughter.",
    hobbies: ["Hiking", "Photography", "Cooking"],
    profession: "Software Engineer",
  },
  {
    id: 2,
    name: "Brian Zulu",
    age: 30,
    location: "Ndola, Zambia",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    bio: "I’m a gym enthusiast who enjoys good food and spontaneous trips. Let’s match and make memories!",
    hobbies: ["Fitness", "Travel", "Music"],
    profession: "Personal Trainer",
  },
  {
    id: 3,
    name: "Daniel Banda",
    age: 25,
    location: "Kitwe, Zambia",
    image:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=800&q=80",
    bio: "Designer at heart, foodie by soul. I’m looking for a deep connection built on shared dreams.",
    hobbies: ["Design", "Food", "Movies"],
    profession: "Graphic Designer",
  },
];

export default function DatingProfiles() {
  const [index, setIndex] = useState(0);
  const [cards, setCards] = useState(profiles);

  const handleSwipe = (direction: "left" | "right") => {
    const newCards = [...cards];
    newCards.shift(); // remove current card
    setCards(newCards);
    setIndex((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground px-4 py-6">
      <ProfileNavigation />
      <div className="relative w-full max-w-sm h-[600px] flex items-center justify-center">
        {cards.length > 0 ? (
          cards.map((profile, i) => (
            <SwipeCard
              key={profile.id}
              profile={profile}
              onSwipe={handleSwipe}
              index={i}
            />
          ))
        ) : (
          <p className="text-muted-foreground text-center">
            No more profiles nearby 💔 Try to update your filters
          </p>
        )}
      </div>

      {cards.length > 0 && (
        <div className="flex gap-6 mt-6">
          <Button
            size="icon"
            variant="outline"
            className="w-14 h-14 rounded-full border border-destructive text-destructive"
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

export function SwipeCard({ profile, onSwipe, index }: any) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);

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
      style={{ x, rotate, zIndex: 100 - index }}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full max-w-sm h-[600px]"
      initial={{ scale: 1, opacity: 1 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden h-full shadow-lg border-none rounded-2xl">
        <div className="relative w-full h-3/5">
          <img
            src={profile.image}
            alt={profile.name}
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
            <h2 className="text-xl font-bold">
              {profile.name}, {profile.age}
            </h2>
            <p className="text-sm opacity-90">{profile.location}</p>
          </div>
        </div>
        <CardContent className="overflow-y-auto h-2/5 p-4 space-y-3">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" /> About
            </h3>
            <p className="text-sm text-muted-foreground">{profile.bio}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Star className="w-5 h-5 text-accent" /> Hobbies
            </h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {profile.hobbies.map((hobby: string) => (
                <li
                  key={hobby}
                  className="bg-muted px-3 py-1 rounded-full text-foreground"
                >
                  {hobby}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Profession</h3>
            <p className="text-sm text-muted-foreground">
              {profile.profession}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
