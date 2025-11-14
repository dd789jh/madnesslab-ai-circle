import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Connect with AI enthusiasts worldwide",
  "Access exclusive resources and tools",
  "Participate in monthly challenges",
  "Get featured in our showcase",
  "Early access to new AI technologies"
];

const About = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Built by <span className="text-primary">Innovators</span>,
              <br />
              For Innovators
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              MadnessLab was founded in 2024 by a group of AI researchers and developers 
              who wanted to create a space where experimentation meets collaboration. 
              We believe that the future of AI is built together, not in isolation.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="shadow-glow">
              Start Your Journey
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-primary p-8 shadow-glow">
              <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl font-bold text-primary mb-4">AI</div>
                  <p className="text-xl font-semibold mb-2">Innovation Hub</p>
                  <p className="text-muted-foreground">
                    Where ideas become reality
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
