import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProfileCard from "@/components/ProfileCard";
import Pricing from "@/components/Pricing";
import { profiles } from "@/constants/data";

const Index = () => {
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
              Browse authentic profiles and connect with people who share your
              interests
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
