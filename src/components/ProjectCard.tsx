import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, CheckCircle, TrendingUp, Home, Ruler, IndianRupee, Package, Building2, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "@/data/mockProjects";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card">
      {/* Image Section with Carousel */}
      <div className="relative h-52 bg-muted overflow-hidden group">
        <img
          src={project.images[currentImageIndex]}
          alt={`${project.name} project image`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Image Navigation */}
        {project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
            
            {/* Image Indicators */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {project.images.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    idx === currentImageIndex ? "bg-primary" : "bg-background/60"
                  }`}
                />
              ))}
            </div>

            {/* More Images Badge */}
            <Badge className="absolute bottom-2 right-2 bg-background/80 text-foreground text-xs">
              +{project.images.length - 1} more
            </Badge>
          </>
        )}

        {/* RERA Badge */}
        {project.reraVerified && (
          <Badge className="absolute top-3 right-3 bg-verified text-verified-foreground shadow-md">
            <CheckCircle className="h-3 w-3 mr-1" />
            RERA Verified
          </Badge>
        )}
      </div>

      <CardContent className="p-5 space-y-4">
        {/* Project Name & Developer */}
        <div>
          <h3 className="text-lg font-bold text-foreground leading-tight">{project.name}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{project.developer}</p>
        </div>

        {/* Location */}
        <div className="flex items-center text-muted-foreground">
          <MapPin className="h-4 w-4 mr-1.5 text-primary flex-shrink-0" />
          <span className="text-sm">{project.location} • {project.distanceFromPune} km from Pune</span>
        </div>

        {/* Key Details Grid */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          {/* RERA Number */}
          <div className="flex items-start gap-2">
            <CheckCircle className="h-4 w-4 text-verified flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">RERA</p>
              <p className="font-medium text-foreground text-xs leading-tight">{project.reraNumber}</p>
            </div>
          </div>

          {/* Number of Plots */}
          <div className="flex items-start gap-2">
            <Home className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Plots</p>
              <p className="font-medium text-foreground text-xs">{project.numberOfPlots}</p>
            </div>
          </div>

          {/* Project Size */}
          <div className="flex items-start gap-2">
            <Building2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Project Size</p>
              <p className="font-medium text-foreground text-xs">{project.totalProjectSize}</p>
            </div>
          </div>

          {/* FSI */}
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-verified flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">FSI</p>
              <p className="font-medium text-foreground text-xs">{project.fsi}</p>
            </div>
          </div>

          {/* Plot Size Range */}
          <div className="flex items-start gap-2">
            <Ruler className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Plot Size</p>
              <p className="font-medium text-foreground text-xs">{project.plotSizeStart} - {project.plotSizeEnd}</p>
            </div>
          </div>

          {/* Inventory */}
          <div className="flex items-start gap-2">
            <Package className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Inventory</p>
              <p className="font-medium text-foreground text-xs truncate" title={project.inventoryAvailable}>{project.inventoryAvailable}</p>
            </div>
          </div>
        </div>

        {/* Land Ownership */}
        <div className="bg-muted/50 rounded-lg p-2.5">
          <p className="text-xs text-muted-foreground">Land Ownership</p>
          <p className="text-sm font-medium text-foreground">{project.landOwnershipType}</p>
        </div>

        {/* Price Section */}
        <div className="pt-3 border-t border-border">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs text-muted-foreground">Price Range</p>
              {project.priceStart > 0 ? (
                <p className="text-xl font-bold text-primary">
                  {formatPrice(project.priceStart)} - {formatPrice(project.priceEnd)}
                </p>
              ) : (
                <p className="text-lg font-semibold text-muted-foreground">Price on request</p>
              )}
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Per sq ft</p>
              {project.pricePerSqFt > 0 ? (
                <p className="text-base font-semibold text-foreground flex items-center justify-end">
                  <IndianRupee className="h-3.5 w-3.5" />
                  {project.pricePerSqFt.toLocaleString()}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">On request</p>
              )}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => navigate(`/project/${project.id}`)}
        >
          View Details
        </Button>
        <Button
          className="flex-1 bg-primary hover:bg-primary/90"
          onClick={() => navigate(`/map?project=${project.id}`)}
        >
          <MapPin className="h-4 w-4 mr-1" />
          View on Map
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
