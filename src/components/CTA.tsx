import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Join the <span className="text-primary">Madness</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get early access to exclusive content, events, and connect with thousands 
            of AI enthusiasts around the world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1"
            />
            <Button className="shadow-glow group">
              Join Now
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            No credit card required. Free to join. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
