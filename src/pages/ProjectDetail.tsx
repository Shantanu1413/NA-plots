import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import { getPropertyById } from "@/services/properties";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  MapPin, CheckCircle, TrendingUp, Home, Zap,
  Shield, Droplet, ArrowLeft, Calculator, Loader2
} from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plotSize, setPlotSize] = useState("");
  const [buildableArea, setBuildableArea] = useState<number | null>(null);

  // Fetch property from Supabase
  const { data: project, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => getPropertyById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container px-4 py-20 text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">
            {error ? 'Error Loading Project' : 'Project Not Found'}
          </h1>
          <p className="text-muted-foreground mb-4">
            {error instanceof Error ? error.message : 'The project you are looking for does not exist.'}
          </p>
          <Button onClick={() => navigate("/projects")}>
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  const calculateBuildableArea = () => {
    const size = parseFloat(plotSize);
    if (size && size > 0) {
      setBuildableArea(size * project.fsi);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-8 bg-muted/30">
        <div className="container px-4">
          <Button 
            variant="ghost" 
            className="mb-4"
            onClick={() => navigate("/projects")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Hero Image */}
              <div className="relative h-96 rounded-xl overflow-hidden">
                <img 
                  src={project.images[0]} 
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
                {project.reraVerified && (
                  <Badge className="absolute top-4 right-4 bg-verified text-verified-foreground text-base px-4 py-2">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    RERA Verified
                  </Badge>
                )}
              </div>

              {/* Project Info */}
              <div>
                <h1 className="text-4xl font-bold mb-2">{project.name}</h1>
                <p className="text-xl text-muted-foreground mb-4">{project.developer}</p>
                <div className="flex items-center text-muted-foreground mb-6">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{project.location} • {project.distanceFromPune} km from Pune</span>
                </div>
                <p className="text-lg leading-relaxed">{project.description}</p>
              </div>

              {/* Technical Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Technical Details</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">RERA Number</p>
                    <p className="font-semibold">{project.reraNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">FSI (Floor Space Index)</p>
                    <p className="font-semibold flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1 text-verified" />
                      {project.fsi}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Plot Sizes Available</p>
                    <p className="font-semibold">{project.plotSizeStart} - {project.plotSizeEnd}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price Range</p>
                    <p className="font-semibold">₹{project.pricePerSqFt.toLocaleString()}/sq ft</p>
                  </div>
                </CardContent>
              </Card>

              {/* FSI Calculator */}
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calculator className="h-5 w-5 mr-2 text-primary" />
                    FSI Calculator - Calculate Your Buildable Area
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="plotSize">Enter Plot Size (sq ft)</Label>
                      <Input 
                        id="plotSize"
                        type="number"
                        placeholder="e.g., 1500"
                        value={plotSize}
                        onChange={(e) => setPlotSize(e.target.value)}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button 
                        onClick={calculateBuildableArea}
                        className="w-full"
                      >
                        Calculate
                      </Button>
                    </div>
                  </div>
                  
                  {buildableArea !== null && (
                    <div className="p-4 bg-verified/10 rounded-lg border-2 border-verified/20">
                      <p className="text-sm text-muted-foreground mb-1">Total Buildable Area</p>
                      <p className="text-3xl font-bold text-verified">
                        {buildableArea.toLocaleString()} sq ft
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Based on FSI of {project.fsi} × {plotSize} sq ft plot
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Amenities */}
              <Card>
                <CardHeader>
                  <CardTitle>Amenities & Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {project.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-verified flex-shrink-0" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Connectivity */}
              <Card>
                <CardHeader>
                  <CardTitle>Connectivity & Nearby Facilities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Home className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Highway</p>
                      <p className="text-sm text-muted-foreground">{project.connectivity.nearestHighway}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Home className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">School</p>
                      <p className="text-sm text-muted-foreground">{project.connectivity.nearestSchool}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Home className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Hospital</p>
                      <p className="text-sm text-muted-foreground">{project.connectivity.nearestHospital}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Home className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Market</p>
                      <p className="text-sm text-muted-foreground">{project.connectivity.nearestMarket}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Pricing Card */}
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Pricing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                    {project.priceStart > 0 ? (
                      <p className="text-4xl font-bold text-primary">
                        ₹{(project.priceStart / 100000).toFixed(1)}L
                      </p>
                    ) : (
                      <p className="text-2xl font-semibold text-muted-foreground">Price on request</p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price per sq ft</p>
                    <p className="text-2xl font-semibold">
                      ₹{project.pricePerSqFt.toLocaleString()}
                    </p>
                  </div>
                  <div className="pt-4 space-y-2">
                    <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
                      Get Land Loan
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      Request Callback
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => navigate(`/map?project=${project.id}`)}
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      View on Map
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
