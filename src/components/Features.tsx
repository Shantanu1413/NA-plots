import { ShieldCheck, Calculator, Map, Building, TrendingUp, FileCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "RERA Verified",
    description: "Every project is 100% RERA-registered and verified",
    color: "text-verified",
  },
  {
    icon: Calculator,
    title: "FSI Calculator",
    description: "Calculate exact buildable area for your plot instantly",
    color: "text-primary",
  },
  {
    icon: Map,
    title: "Map-First Discovery",
    description: "Interactive map to explore plots by location",
    color: "text-accent",
  },
  {
    icon: Building,
    title: "Only NA Plots",
    description: "Non-Agricultural land ready for construction",
    color: "text-verified",
  },
  {
    icon: TrendingUp,
    title: "Banking Support",
    description: "Partner banks for land loan assistance",
    color: "text-primary",
  },
  {
    icon: FileCheck,
    title: "100% Genuine",
    description: "No agricultural or unverified listings",
    color: "text-accent",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The most transparent and trustworthy NA plot portal in Pune region
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`p-4 rounded-full bg-muted ${feature.color}`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
