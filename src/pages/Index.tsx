import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProfileCard from "@/components/ProfileCard";
import Pricing from "@/components/Pricing";

const Index = () => {
  // Sample profiles data
  const profiles = [
    {
      name: "Sarah",
      age: 28,
      location: "New York, NY",
      occupation: "Designer",
      bio: "Coffee enthusiast, weekend hiker, and aspiring chef. Looking for someone to share adventures and good conversations with.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop",
      interests: ["Travel", "Cooking", "Photography", "Hiking"]
    },
    {
      name: "Michael",
      age: 31,
      location: "San Francisco, CA",
      occupation: "Software Engineer",
      bio: "Tech geek by day, musician by night. Love exploring new restaurants and live music venues.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop",
      interests: ["Music", "Tech", "Food", "Guitar"]
    },
    {
      name: "Emma",
      age: 26,
      location: "Los Angeles, CA",
      occupation: "Marketing Manager",
      bio: "Beach lover, yoga instructor, and book nerd. Seeking genuine connections and meaningful conversations.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop",
      interests: ["Yoga", "Reading", "Surfing", "Art"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero />

      {/* Discover Section */}
      <section id="discover" className="py-20">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Amazing People
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse authentic profiles and connect with people who share your interests
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {profiles.map((profile, index) => (
              <ProfileCard key={index} {...profile} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <div id="pricing">
        <Pricing />
      </div>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-muted/30">
        <div className="container px-4 mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 Spark. Find your perfect match today.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
