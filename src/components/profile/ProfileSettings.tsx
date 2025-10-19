import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Camera, Plus, X } from "lucide-react";
import { useState } from "react";

const ProfileSettings = () => {
  const [interests, setInterests] = useState(["Travel", "Photography", "Cooking", "Yoga"]);
  const [newInterest, setNewInterest] = useState("");

  const addInterest = () => {
    if (newInterest.trim() && interests.length < 10) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest("");
    }
  };

  const removeInterest = (index: number) => {
    setInterests(interests.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      {/* Profile Photo */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-6">Profile Photo</h3>
        
        <div className="flex items-center gap-6">
          <div className="relative group">
            <Avatar className="w-32 h-32 border-4 border-primary/20">
              <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <button className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Camera className="w-8 h-8 text-white" />
            </button>
          </div>
          
          <div className="flex-1">
            <h4 className="font-semibold mb-2">Upload a new photo</h4>
            <p className="text-sm text-muted-foreground mb-4">
              JPG, PNG or GIF. Max size 5MB.
            </p>
            <Button variant="outline" className="rounded-full">
              Choose Photo
            </Button>
          </div>
        </div>
      </Card>

      {/* Basic Info */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-6">Basic Information</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input 
              id="name" 
              placeholder="Enter your name" 
              defaultValue="Jane Doe"
              className="mt-2 rounded-xl"
            />
          </div>
          
          <div>
            <Label htmlFor="age">Age</Label>
            <Input 
              id="age" 
              type="number" 
              placeholder="Your age" 
              defaultValue="28"
              className="mt-2 rounded-xl"
            />
          </div>
          
          <div>
            <Label htmlFor="location">Location</Label>
            <Input 
              id="location" 
              placeholder="City, State" 
              defaultValue="New York, NY"
              className="mt-2 rounded-xl"
            />
          </div>
          
          <div>
            <Label htmlFor="occupation">Occupation</Label>
            <Input 
              id="occupation" 
              placeholder="Your job title" 
              defaultValue="Product Designer"
              className="mt-2 rounded-xl"
            />
          </div>
        </div>

        <div className="mt-6">
          <Label htmlFor="bio">Bio</Label>
          <Textarea 
            id="bio" 
            placeholder="Tell people about yourself..."
            defaultValue="Coffee enthusiast, weekend hiker, and aspiring chef. Looking for someone to share adventures and good conversations with."
            className="mt-2 rounded-xl min-h-[120px]"
          />
          <p className="text-xs text-muted-foreground mt-2">
            500 characters maximum
          </p>
        </div>
      </Card>

      {/* Interests */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-2">Interests</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Add up to 10 interests to help others get to know you
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {interests.map((interest, index) => (
            <Badge 
              key={index} 
              variant="secondary" 
              className="bg-muted hover:bg-muted/80 rounded-full pl-4 pr-2 py-2 text-sm"
            >
              {interest}
              <button
                onClick={() => removeInterest(index)}
                className="ml-2 hover:text-destructive transition-colors duration-200"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>

        {interests.length < 10 && (
          <div className="flex gap-2">
            <Input
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              placeholder="Add an interest"
              className="rounded-xl"
              onKeyPress={(e) => e.key === 'Enter' && addInterest()}
            />
            <Button 
              onClick={addInterest}
              variant="outline" 
              size="icon"
              className="rounded-full shrink-0"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </Card>

      {/* Gallery */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-2">Photo Gallery</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Add up to 6 photos to showcase your personality
        </p>

        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-square rounded-2xl bg-muted/30 overflow-hidden">
              <img 
                src={`https://images.unsplash.com/photo-149479010837${i}?w=400&auto=format&fit=crop`}
                alt={`Gallery ${i}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {[4, 5, 6].map((i) => (
            <button 
              key={i}
              className="aspect-square rounded-2xl bg-muted/30 flex items-center justify-center hover:bg-muted/50 transition-colors duration-200 border-2 border-dashed border-border"
            >
              <Plus className="w-8 h-8 text-muted-foreground" />
            </button>
          ))}
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" className="rounded-full px-8">
          Cancel
        </Button>
        <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default ProfileSettings;
