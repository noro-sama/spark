import Navigation from "@/components/Navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProfileSettings from "@/components/profile/ProfileSettings";
import FilterPreferences from "@/components/profile/FilterPreferences";
import Verification from "@/components/profile/Verification";
import NotificationSettings from "@/components/profile/NotificationSettings";
import Billing from "@/components/profile/Billing";
import { User, Sliders, ShieldCheck, Bell, CreditCard } from "lucide-react";
import ProfileNavigation from "@/components/profile/ProfileNav";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background">
      <ProfileNavigation />

      <main className="pt-24 pb-12">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Your Profile</h1>
            <p className="text-muted-foreground">
              Manage your account settings and preferences
            </p>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8 h-auto p-1 bg-muted/50 rounded-2xl">
              <TabsTrigger
                value="profile"
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm py-3"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger
                value="filters"
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm py-3"
              >
                <Sliders className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
              </TabsTrigger>
              <TabsTrigger
                value="verification"
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm py-3"
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden sm:inline">Verify</span>
              </TabsTrigger>
              <TabsTrigger
                value="notifications"
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm py-3"
              >
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Alerts</span>
              </TabsTrigger>
              <TabsTrigger
                value="billing"
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm py-3"
              >
                <CreditCard className="w-4 h-4" />
                <span className="hidden sm:inline">Billing</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <ProfileSettings />
            </TabsContent>

            <TabsContent value="filters">
              <FilterPreferences />
            </TabsContent>

            <TabsContent value="verification">
              <Verification />
            </TabsContent>

            <TabsContent value="notifications">
              <NotificationSettings />
            </TabsContent>

            <TabsContent value="billing">
              <Billing />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Profile;
// key SHA256:2DcZN4wrCUrMLDxNDH4ZT0ZRzpD3a6FYeKy9+mcxSgM
