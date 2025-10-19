import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Crown } from "lucide-react";

const Pricing = () => {
  const features = {
    free: [
      "Create a profile",
      "Browse profiles",
      "5 likes per day",
      "Match with others",
      "Basic filters"
    ],
    premium: [
      "Everything in Free",
      "Unlimited likes",
      "See who liked you",
      "Advanced filters",
      "Priority profile visibility",
      "Read receipts",
      "Undo swipes"
    ]
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start for free or unlock premium features to enhance your dating experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <Card className="p-8 rounded-3xl border-2 hover:shadow-[var(--shadow-card)] transition-all duration-300">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-muted-foreground">Perfect to get started and find your match</p>
            </div>

            <ul className="space-y-4 mb-8">
              {features.free.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-primary/10 p-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" variant="outline" className="w-full rounded-full border-2 hover:bg-card/50 transition-all duration-300">
              Get Started
            </Button>
          </Card>

          {/* Premium Plan */}
          <Card className="p-8 rounded-3xl border-2 border-primary relative overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-300">
            {/* Premium badge */}
            <div className="absolute top-4 right-4">
              <div className="flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                <Crown className="w-4 h-4" />
                Popular
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold">$9.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-muted-foreground">Unlock all features and boost your chances</p>
            </div>

            <ul className="space-y-4 mb-8">
              {features.premium.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-primary/10 p-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className={index === 0 ? "font-semibold" : ""}>{feature}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Crown className="w-5 h-5 mr-2" />
              Go Premium
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
