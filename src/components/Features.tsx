import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Users, Zap, MessageSquare, BookOpen, Trophy } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Workshops",
    description: "Learn from industry experts through hands-on workshops and masterclasses on cutting-edge AI topics."
  },
  {
    icon: Users,
    title: "Collaborative Projects",
    description: "Connect with like-minded innovators and work together on groundbreaking AI initiatives."
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    description: "Access tools and resources to quickly bring your AI ideas from concept to reality."
  },
  {
    icon: MessageSquare,
    title: "Active Discussions",
    description: "Engage in meaningful conversations about AI trends, research, and practical applications."
  },
  {
    icon: BookOpen,
    title: "Knowledge Base",
    description: "Comprehensive resources, tutorials, and documentation to accelerate your AI journey."
  },
  {
    icon: Trophy,
    title: "Hackathons & Events",
    description: "Participate in competitions and events to showcase your skills and win exciting prizes."
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-gradient-hero">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Join <span className="text-primary">MadnessLab</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to thrive in the AI ecosystem, all in one place.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-border shadow-card-custom transition-all hover:shadow-glow hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
