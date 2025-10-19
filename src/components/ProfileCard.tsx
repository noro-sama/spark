import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, Heart, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProfileCardProps {
  name: string;
  age: number;
  location: string;
  occupation: string;
  bio: string;
  image: string;
  interests: string[];
}

const ProfileCard = ({ name, age, location, occupation, bio, image, interests }: ProfileCardProps) => {
  return (
    <Card className="relative overflow-hidden group hover:shadow-[var(--shadow-hover)] transition-all duration-300 rounded-3xl border-0 bg-card">
      {/* Image */}
      <div className="relative h-[400px] overflow-hidden rounded-t-3xl">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-3xl font-bold mb-2">
            {name}, {age}
          </h3>
          <div className="flex items-center gap-4 text-sm mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              <span>{occupation}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-muted-foreground mb-4 line-clamp-2">{bio}</p>
        
        {/* Interests */}
        <div className="flex flex-wrap gap-2 mb-6">
          {interests.map((interest, index) => (
            <Badge key={index} variant="secondary" className="bg-muted hover:bg-muted/80 rounded-full">
              {interest}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button 
            size="lg" 
            variant="outline" 
            className="flex-1 rounded-full border-2 hover:bg-destructive/10 hover:border-destructive hover:text-destructive transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </Button>
          <Button 
            size="lg" 
            className="flex-1 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Heart className="w-5 h-5 mr-2" />
            Like
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProfileCard;
