import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell, Mail, MessageSquare, Heart, Star, UserPlus } from "lucide-react";

const NotificationSettings = () => {
  return (
    <div className="space-y-6">
      {/* Push Notifications */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Bell className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Push Notifications</h3>
            <p className="text-sm text-muted-foreground">Get notified on your device</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="push-matches" className="font-semibold">New Matches</Label>
                <p className="text-sm text-muted-foreground">When someone likes you back</p>
              </div>
            </div>
            <Switch id="push-matches" defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="push-messages" className="font-semibold">Messages</Label>
                <p className="text-sm text-muted-foreground">When someone sends you a message</p>
              </div>
            </div>
            <Switch id="push-messages" defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div className="flex items-center gap-3">
              <UserPlus className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="push-likes" className="font-semibold">Someone Likes You</Label>
                <p className="text-sm text-muted-foreground">When you receive a new like</p>
              </div>
            </div>
            <Switch id="push-likes" defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="push-super" className="font-semibold">Super Likes</Label>
                <p className="text-sm text-muted-foreground">When someone super likes you</p>
              </div>
            </div>
            <Switch id="push-super" defaultChecked />
          </div>
        </div>
      </Card>

      {/* Email Notifications */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Email Notifications</h3>
            <p className="text-sm text-muted-foreground">Receive updates via email</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="email-matches" className="font-semibold">Match Updates</Label>
              <p className="text-sm text-muted-foreground">Weekly summary of your matches</p>
            </div>
            <Switch id="email-matches" defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="email-messages" className="font-semibold">Message Digest</Label>
              <p className="text-sm text-muted-foreground">Daily summary of unread messages</p>
            </div>
            <Switch id="email-messages" />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="email-tips" className="font-semibold">Dating Tips</Label>
              <p className="text-sm text-muted-foreground">Helpful advice and success stories</p>
            </div>
            <Switch id="email-tips" defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="email-promo" className="font-semibold">Promotions</Label>
              <p className="text-sm text-muted-foreground">Special offers and updates</p>
            </div>
            <Switch id="email-promo" />
          </div>
        </div>
      </Card>

      {/* Do Not Disturb */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-2">Do Not Disturb</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Set quiet hours when you don't want to receive notifications
        </p>

        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl mb-4">
          <div>
            <Label htmlFor="dnd" className="font-semibold">Enable Do Not Disturb</Label>
            <p className="text-sm text-muted-foreground">10:00 PM - 8:00 AM</p>
          </div>
          <Switch id="dnd" />
        </div>

        <Button variant="outline" className="w-full rounded-full">
          Customize Quiet Hours
        </Button>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" className="rounded-full px-8">
          Reset to Default
        </Button>
        <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default NotificationSettings;
