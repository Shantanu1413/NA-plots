import { useState } from "react";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import { getAllProperties } from "@/services/properties";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle, MapPin as MapPinIcon, Loader2 } from "lucide-react";

const mapContainerStyle = {
  width: "100%",
  height: "calc(100vh - 64px)",
};

const center = {
  lat: 18.5204,
  lng: 73.8567, // Pune coordinates
};

const MapView = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const projectIdFromUrl = searchParams.get("project");

  // Fetch properties from Supabase
  const { data: mockProjects = [], isLoading } = useQuery({
    queryKey: ['properties'],
    queryFn: getAllProperties,
  });

  // Get Google Maps API key from environment variables
  const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="h-[calc(100vh-64px)] flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-lg">Loading map data...</p>
          </div>
        </div>
      </div>
    );
  }

  // If no API key is configured, show setup instructions
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="relative">
          <div className="h-[calc(100vh-64px)] bg-muted flex items-center justify-center">
            <div className="text-center max-w-md p-8 bg-background rounded-lg shadow-lg">
              <MapPinIcon className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-4">Interactive Map View</h2>
              <p className="text-muted-foreground mb-6">
                To enable the interactive map with all RERA-verified projects, add a Google Maps API key to your .env file.
              </p>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg text-left">
                  <p className="text-sm font-semibold mb-2">Setup Instructions:</p>
                  <ol className="text-sm space-y-2 text-muted-foreground list-decimal list-inside">
                    <li>Get API key from <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Google Cloud Console</a></li>
                    <li>Add to .env file: <code className="bg-muted-foreground/10 px-1 rounded">VITE_GOOGLE_MAPS_API_KEY=your_key</code></li>
                    <li>Restart dev server</li>
                  </ol>
                  <p className="text-sm font-semibold mt-4 mb-2">Features include:</p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Interactive project markers</li>
                    <li>• Click markers for quick details</li>
                    <li>• Green pins for RERA verified</li>
                    <li>• Navigate to full project details</li>
                  </ul>
                </div>
                <Button
                  className="w-full"
                  onClick={() => navigate("/projects")}
                >
                  View All Projects
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render the actual Google Map
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative">
        <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={10}
            options={{
              mapTypeControl: false,
              fullscreenControl: true,
              streetViewControl: false,
            }}
          >
            {mockProjects.map((project) => (
              <Marker
                key={project.id}
                position={{ lat: project.latitude, lng: project.longitude }}
                onClick={() => setSelectedProject(project.id)}
                icon={{
                  url: project.reraVerified
                    ? "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%2322c55e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z'/%3E%3C/svg%3E"
                    : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%233b82f6'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z'/%3E%3C/svg%3E",
                }}
              />
            ))}

            {selectedProject && (
              <InfoWindow
                position={{
                  lat: mockProjects.find(p => p.id === selectedProject)!.latitude,
                  lng: mockProjects.find(p => p.id === selectedProject)!.longitude,
                }}
                onCloseClick={() => setSelectedProject(null)}
              >
                <div className="p-2 max-w-xs">
                  {(() => {
                    const project = mockProjects.find(p => p.id === selectedProject)!;
                    return (
                      <>
                        <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{project.developer}</p>
                        {project.reraVerified && (
                          <Badge className="mb-2 bg-verified text-verified-foreground">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            RERA Verified
                          </Badge>
                        )}
                        <p className="text-sm mb-2">{project.location}</p>
                        <p className="font-semibold text-primary mb-3">
                          {project.priceStart > 0 ? `₹${(project.priceStart / 100000).toFixed(1)}L onwards` : 'Price on request'}
                        </p>
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => navigate(`/project/${project.id}`)}
                        >
                          View Details
                        </Button>
                      </>
                    );
                  })()}
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>
    </div>
  );
};

export default MapView;
