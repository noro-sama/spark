import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Camera, CheckCircle2, AlertCircle, Clock } from "lucide-react";

const Verification = () => {
  return (
    <div className="space-y-6">
      {/* Verification Status */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)] bg-gradient-to-br from-card to-primary/5">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold">Verification Status</h3>
              <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20 rounded-full">
                <Clock className="w-3 h-3 mr-1" />
                Pending
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Your verification is being reviewed. This usually takes 24-48 hours.
            </p>
          </div>
        </div>
      </Card>

      {/* Why Verify */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-4">Why Get Verified?</h3>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-semibold mb-1">Build Trust</h4>
              <p className="text-sm text-muted-foreground">
                Verified badge shows you're a real person, increasing matches by up to 3x
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-semibold mb-1">Priority Visibility</h4>
              <p className="text-sm text-muted-foreground">
                Verified profiles appear higher in search results and recommendations
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-semibold mb-1">Enhanced Safety</h4>
              <p className="text-sm text-muted-foreground">
                Verification helps create a safer community for everyone
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-semibold mb-1">Stand Out</h4>
              <p className="text-sm text-muted-foreground">
                Only 30% of users are verified - be part of the trusted community
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Verification Steps */}
      <Card className="p-6 rounded-3xl border-0 shadow-[var(--shadow-card)]">
        <h3 className="text-xl font-bold mb-6">How It Works</h3>

        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm shrink-0">
              1
            </div>
            <div>
              <h4 className="font-semibold mb-2">Take a Selfie</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Follow the on-screen instructions to capture a clear photo
              </p>
              <div className="aspect-video bg-muted/30 rounded-2xl flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Camera interface preview</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm shrink-0">
              2
            </div>
            <div>
              <h4 className="font-semibold mb-2">Strike a Pose</h4>
              <p className="text-sm text-muted-foreground">
                Match the pose shown on screen so we can verify it's really you
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm shrink-0">
              3
            </div>
            <div>
              <h4 className="font-semibold mb-2">Get Verified</h4>
              <p className="text-sm text-muted-foreground">
                Our team reviews your photo within 24-48 hours
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Important Notes */}
      <Card className="p-6 rounded-3xl border-0 bg-blue-500/5 border-blue-500/20">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold mb-2 text-blue-600">Important Notes</h4>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Make sure your face is clearly visible</li>
              <li>Remove sunglasses, hats, or masks</li>
              <li>Ensure good lighting</li>
              <li>Photos must match your profile pictures</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button 
          size="lg"
          className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <Camera className="w-5 h-5 mr-2" />
          Start Verification
        </Button>
      </div>
    </div>
  );
};

export default Verification;
