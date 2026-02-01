import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-plots.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>
      
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Only RERA-Registered NA Plots
            <span className="block text-3xl md:text-5xl mt-2">in Pune + 150 km</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            100% verified listings. Transparent pricing. FSI calculators. Map-first discovery.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto text-lg px-8"
              onClick={() => navigate("/projects")}
            >
              <Search className="mr-2 h-5 w-5" />
              Browse All Projects
            </Button>
            <Button 
              size="lg"
              className="w-full sm:w-auto text-lg px-8 bg-accent hover:bg-accent/90"
              onClick={() => navigate("/map")}
            >
              <MapPin className="mr-2 h-5 w-5" />
              View on Map
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
