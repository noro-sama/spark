import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const FilterPreferences = () => {
  const [ageRange, setAgeRange] = useState([25, 35]);
  const [distance, setDistance] = useState([50]);

  return (
    <div className="space-y-6">
      {/* Match Preferences */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-6">Match Preferences</h3>
        
        <div className="space-y-8">
          <div>
            <Label className="text-base font-semibold">Interested in</Label>
            <RadioGroup defaultValue="women" className="mt-4 space-y-3">
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="women" id="women" />
                <Label htmlFor="women" className="font-normal cursor-pointer">Women</Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="men" id="men" />
                <Label htmlFor="men" className="font-normal cursor-pointer">Men</Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="everyone" id="everyone" />
                <Label htmlFor="everyone" className="font-normal cursor-pointer">Everyone</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label className="text-base font-semibold">Age Range</Label>
              <span className="text-sm text-muted-foreground">
                {ageRange[0]} - {ageRange[1]} years old
              </span>
            </div>
            <Slider
              value={ageRange}
              onValueChange={setAgeRange}
              min={18}
              max={65}
              step={1}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label className="text-base font-semibold">Maximum Distance</Label>
              <span className="text-sm text-muted-foreground">
                {distance[0]} miles
              </span>
            </div>
            <Slider
              value={distance}
              onValueChange={setDistance}
              min={1}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Deal Breakers */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-2">Deal Breakers</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Only show profiles that meet these criteria
        </p>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="verified" className="font-semibold">Verified profiles only</Label>
              <p className="text-sm text-muted-foreground">Show only verified users</p>
            </div>
            <Switch id="verified" />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="photos" className="font-semibold">Multiple photos</Label>
              <p className="text-sm text-muted-foreground">At least 3 photos in profile</p>
            </div>
            <Switch id="photos" defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
            <div>
              <Label htmlFor="bio" className="font-semibold">Complete bio</Label>
              <p className="text-sm text-muted-foreground">Must have written a bio</p>
            </div>
            <Switch id="bio" defaultChecked />
          </div>
        </div>
      </Card>

      {/* Interest Filters */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-2">Interest Filters</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Prioritize profiles with these interests
        </p>

        <div className="flex flex-wrap gap-2">
          {["Travel", "Fitness", "Music", "Art", "Cooking", "Reading", "Photography", "Sports", "Gaming", "Nature"].map((interest) => (
            <Badge
              key={interest}
              variant="outline"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 rounded-full px-4 py-2"
            >
              {interest}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" className="rounded-full px-8">
          Reset to Default
        </Button>
        <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterPreferences;
