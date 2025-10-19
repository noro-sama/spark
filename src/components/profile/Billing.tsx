import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Crown, Calendar, CheckCircle2, ArrowRight, Star } from "lucide-react";

const Billing = () => {
  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)] bg-gradient-to-br from-card to-muted/20">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Crown className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold">Premium Plan</h3>
                <Badge className="bg-primary text-primary-foreground rounded-full">Active</Badge>
              </div>
              <p className="text-sm text-muted-foreground">$9.99/month</p>
            </div>
          </div>
          <Button variant="outline" className="rounded-full">
            Manage Plan
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-card rounded-2xl">
            <Calendar className="w-5 h-5 text-primary mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Next billing date</p>
            <p className="font-semibold">January 15, 2025</p>
          </div>

          <div className="p-4 bg-card rounded-2xl">
            <Star className="w-5 h-5 text-primary mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Member since</p>
            <p className="font-semibold">October 2024</p>
          </div>

          <div className="p-4 bg-card rounded-2xl">
            <CheckCircle2 className="w-5 h-5 text-primary mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Plan status</p>
            <p className="font-semibold">Auto-renew on</p>
          </div>
        </div>
      </Card>

      {/* Payment Method */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-6">Payment Method</h3>

        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-gradient-to-br from-blue-600 to-blue-400 rounded flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold">•••• •••• •••• 4242</p>
              <p className="text-sm text-muted-foreground">Expires 12/25</p>
            </div>
          </div>
          <Badge variant="secondary" className="rounded-full">Default</Badge>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 rounded-full">
            Update Card
          </Button>
          <Button variant="outline" className="flex-1 rounded-full">
            Add New Card
          </Button>
        </div>
      </Card>

      {/* Upgrade Options */}
      <Card className="p-6 rounded-3xl border-2 border-primary relative overflow-hidden shadow-[var(--shadow-hover)]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="relative">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Unlock More Features</h3>
              <p className="text-muted-foreground">Upgrade to Premium Plus for exclusive benefits</p>
            </div>
            <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full px-3 py-1">
              <Crown className="w-3 h-3 mr-1" />
              Plus
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Priority Support</p>
                <p className="text-sm text-muted-foreground">24/7 premium support</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Advanced Analytics</p>
                <p className="text-sm text-muted-foreground">Profile insights & stats</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Boost Your Profile</p>
                <p className="text-sm text-muted-foreground">10x more visibility</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Unlimited Rewinds</p>
                <p className="text-sm text-muted-foreground">Never miss a match</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold">$19.99<span className="text-lg font-normal text-muted-foreground">/month</span></p>
              <p className="text-sm text-muted-foreground">Save 25% with annual plan</p>
            </div>
            <Button className="rounded-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground shadow-lg">
              Upgrade Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Billing History */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-6">Billing History</h3>

        <div className="space-y-3">
          {[
            { date: "Dec 15, 2024", amount: "$9.99", status: "Paid" },
            { date: "Nov 15, 2024", amount: "$9.99", status: "Paid" },
            { date: "Oct 15, 2024", amount: "$9.99", status: "Paid" },
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-semibold">{invoice.date}</p>
                  <p className="text-sm text-muted-foreground">Premium Subscription</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20 rounded-full">
                  {invoice.status}
                </Badge>
                <p className="font-semibold w-20 text-right">{invoice.amount}</p>
                <Button variant="ghost" size="sm" className="rounded-full">
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Cancel Subscription */}
      <Card className="p-6 rounded-3xl border-0 bg-muted/30">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-semibold mb-2">Need to cancel?</h4>
            <p className="text-sm text-muted-foreground">
              You can cancel your subscription at any time. You'll retain access until the end of your billing period.
            </p>
          </div>
          <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full">
            Cancel Plan
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Billing;
