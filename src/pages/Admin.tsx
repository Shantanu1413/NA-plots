import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import {
  createProperty,
  updateProperty,
  deleteProperty,
  getAllProperties
} from "@/services/properties";
import { verifyReraNumber } from "@/services/reraVerification";
import type { ParsedProjectData } from "@/services/brochureParser";
import type { Project } from "@/data/mockProjects";
import Navbar from "@/components/Navbar";
import BrochureUpload from "@/components/BrochureUpload";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Loader2,
  Plus,
  X,
  Edit,
  Trash2,
  Search,
  CheckCircle,
  XCircle,
  Shield,
  FileUp,
  Eye
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

const Admin = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Project | null>(null);
  const [deletePropertyId, setDeletePropertyId] = useState<string | null>(null);
  const [isVerifyingRera, setIsVerifyingRera] = useState(false);
  const [reraVerificationStatus, setReraVerificationStatus] = useState<{
    verified: boolean;
    message: string;
  } | null>(null);
  const [showBrochureUpload, setShowBrochureUpload] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    developer: "",
    location: "",
    reraNumber: "",
    reraVerified: false,
    numberOfPlots: "",
    totalProjectSize: "",
    plotSizeStart: "",
    plotSizeEnd: "",
    priceStart: "",
    priceEnd: "",
    pricePerSqFt: "",
    inventoryAvailable: "",
    landOwnershipType: "",
    fsi: "",
    latitude: "",
    longitude: "",
    distanceFromPune: "",
    description: "",
    nearestHighway: "",
    nearestSchool: "",
    nearestHospital: "",
    nearestMarket: "",
  });

  const [images, setImages] = useState<string[]>([""]);
  const [amenities, setAmenities] = useState<string[]>([""]);

  // Fetch all properties
  const { data: properties = [], isLoading } = useQuery({
    queryKey: ['properties'],
    queryFn: getAllProperties,
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: createProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] });
      toast({
        title: "Success",
        description: "Property created successfully",
      });
      resetForm();
      setIsFormOpen(false);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create property",
        variant: "destructive",
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Project> }) =>
      updateProperty(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] });
      toast({
        title: "Success",
        description: "Property updated successfully",
      });
      resetForm();
      setIsFormOpen(false);
      setEditingProperty(null);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update property",
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] });
      toast({
        title: "Success",
        description: "Property deleted successfully",
      });
      setDeletePropertyId(null);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete property",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      name: "",
      developer: "",
      location: "",
      reraNumber: "",
      reraVerified: false,
      numberOfPlots: "",
      totalProjectSize: "",
      plotSizeStart: "",
      plotSizeEnd: "",
      priceStart: "",
      priceEnd: "",
      pricePerSqFt: "",
      inventoryAvailable: "",
      landOwnershipType: "",
      fsi: "",
      latitude: "",
      longitude: "",
      distanceFromPune: "",
      description: "",
      nearestHighway: "",
      nearestSchool: "",
      nearestHospital: "",
      nearestMarket: "",
    });
    setImages([""]);
    setAmenities([""]);
    setEditingProperty(null);
    setReraVerificationStatus(null);
  };

  const handleBrochureDataExtracted = (data: ParsedProjectData) => {
    // Pre-fill form with extracted data
    setFormData({
      name: data.name || formData.name,
      developer: data.developer || formData.developer,
      location: data.location || formData.location,
      reraNumber: data.reraNumber || formData.reraNumber,
      reraVerified: false, // Will be verified separately
      numberOfPlots: data.numberOfPlots || formData.numberOfPlots,
      totalProjectSize: data.totalProjectSize || formData.totalProjectSize,
      plotSizeStart: data.plotSizeStart || formData.plotSizeStart,
      plotSizeEnd: data.plotSizeEnd || formData.plotSizeEnd,
      priceStart: data.priceStart || formData.priceStart,
      priceEnd: data.priceEnd || formData.priceEnd,
      pricePerSqFt: data.pricePerSqFt || formData.pricePerSqFt,
      inventoryAvailable: data.inventoryAvailable || formData.inventoryAvailable,
      landOwnershipType: data.landOwnershipType || formData.landOwnershipType,
      fsi: data.fsi || formData.fsi,
      latitude: data.latitude || formData.latitude,
      longitude: data.longitude || formData.longitude,
      distanceFromPune: data.distanceFromPune || formData.distanceFromPune,
      description: data.description || formData.description,
      nearestHighway: data.nearestHighway || formData.nearestHighway,
      nearestSchool: data.nearestSchool || formData.nearestSchool,
      nearestHospital: data.nearestHospital || formData.nearestHospital,
      nearestMarket: data.nearestMarket || formData.nearestMarket,
    });

    // Set amenities if extracted
    if (data.amenities && data.amenities.length > 0) {
      setAmenities(data.amenities);
    }

    // Set images if extracted
    if (data.images && data.images.length > 0) {
      setImages(data.images);
    }

    setShowBrochureUpload(false);
  };

  const createPreviewProject = (): Project => {
    // Create a preview project object from current form data
    return {
      id: "preview-" + Date.now(),
      name: formData.name || "Project Name",
      developer: formData.developer || "Developer Name",
      location: formData.location || "Location",
      reraNumber: formData.reraNumber || "RERA Number",
      reraVerified: formData.reraVerified,
      numberOfPlots: formData.numberOfPlots || "0",
      totalProjectSize: formData.totalProjectSize || "0 acres",
      plotSizeStart: formData.plotSizeStart || "0 sq ft",
      plotSizeEnd: formData.plotSizeEnd || "0 sq ft",
      priceStart: parseInt(formData.priceStart) || 0,
      priceEnd: parseInt(formData.priceEnd) || 0,
      pricePerSqFt: parseInt(formData.pricePerSqFt) || 0,
      inventoryAvailable: formData.inventoryAvailable || "Not specified",
      landOwnershipType: formData.landOwnershipType || "Not specified",
      fsi: parseFloat(formData.fsi) || 0,
      latitude: parseFloat(formData.latitude) || 18.5204,
      longitude: parseFloat(formData.longitude) || 73.8567,
      distanceFromPune: parseFloat(formData.distanceFromPune) || 0,
      description: formData.description || "No description provided",
      images: images.filter(img => img.trim() !== "").length > 0
        ? images.filter(img => img.trim() !== "")
        : ["https://images.unsplash.com/photo-1582407947304-fd86f028f716"],
      amenities: amenities.filter(a => a.trim() !== ""),
      connectivity: {
        nearestHighway: formData.nearestHighway || "Not specified",
        nearestSchool: formData.nearestSchool || "Not specified",
        nearestHospital: formData.nearestHospital || "Not specified",
        nearestMarket: formData.nearestMarket || "Not specified",
      }
    };
  };

  const handleVerifyRera = async () => {
    if (!formData.reraNumber.trim()) {
      toast({
        title: "Error",
        description: "Please enter a RERA number to verify",
        variant: "destructive",
      });
      return;
    }

    setIsVerifyingRera(true);
    setReraVerificationStatus(null);

    try {
      const result = await verifyReraNumber(formData.reraNumber);

      if (result.verified && result.project) {
        setFormData({
          ...formData,
          reraVerified: true,
        });
        setReraVerificationStatus({
          verified: true,
          message: result.message,
        });
        toast({
          title: "RERA Verified",
          description: `Project "${result.project.name}" verified successfully`,
        });
      } else {
        setFormData({
          ...formData,
          reraVerified: false,
        });
        setReraVerificationStatus({
          verified: false,
          message: result.message,
        });
        toast({
          title: "Verification Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      setReraVerificationStatus({
        verified: false,
        message: "Failed to verify RERA number",
      });
      toast({
        title: "Error",
        description: "Failed to verify RERA number. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsVerifyingRera(false);
    }
  };

  const loadPropertyToForm = (property: Project) => {
    setFormData({
      name: property.name,
      developer: property.developer,
      location: property.location,
      reraNumber: property.reraNumber,
      reraVerified: property.reraVerified,
      numberOfPlots: property.numberOfPlots,
      totalProjectSize: property.totalProjectSize,
      plotSizeStart: property.plotSizeStart,
      plotSizeEnd: property.plotSizeEnd,
      priceStart: property.priceStart.toString(),
      priceEnd: property.priceEnd.toString(),
      pricePerSqFt: property.pricePerSqFt.toString(),
      inventoryAvailable: property.inventoryAvailable,
      landOwnershipType: property.landOwnershipType,
      fsi: property.fsi.toString(),
      latitude: property.latitude.toString(),
      longitude: property.longitude.toString(),
      distanceFromPune: property.distanceFromPune.toString(),
      description: property.description,
      nearestHighway: property.connectivity.nearestHighway,
      nearestSchool: property.connectivity.nearestSchool,
      nearestHospital: property.connectivity.nearestHospital,
      nearestMarket: property.connectivity.nearestMarket,
    });
    setImages(property.images.length > 0 ? property.images : [""]);
    setAmenities(property.amenities.length > 0 ? property.amenities : [""]);
    setEditingProperty(property);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Automatically verify RERA before submission if not already verified
    if (formData.reraNumber && !formData.reraVerified && !editingProperty) {
      setIsVerifyingRera(true);
      try {
        const result = await verifyReraNumber(formData.reraNumber);

        if (!result.verified) {
          toast({
            title: "RERA Verification Failed",
            description: "The RERA number could not be verified. Only verified properties can be added.",
            variant: "destructive",
          });
          setIsVerifyingRera(false);
          return;
        }

        // Update form data with verified status
        setFormData({
          ...formData,
          reraVerified: true,
        });

        toast({
          title: "RERA Verified",
          description: `Project verified successfully`,
        });
      } catch (error) {
        toast({
          title: "Verification Error",
          description: "Failed to verify RERA number. Please try again.",
          variant: "destructive",
        });
        setIsVerifyingRera(false);
        return;
      }
      setIsVerifyingRera(false);
    }

    const propertyData: Omit<Project, 'id'> = {
      name: formData.name,
      developer: formData.developer,
      location: formData.location,
      reraNumber: formData.reraNumber,
      reraVerified: formData.reraVerified,
      numberOfPlots: formData.numberOfPlots,
      totalProjectSize: formData.totalProjectSize,
      plotSizeStart: formData.plotSizeStart,
      plotSizeEnd: formData.plotSizeEnd,
      priceStart: parseFloat(formData.priceStart) || 0,
      priceEnd: parseFloat(formData.priceEnd) || 0,
      pricePerSqFt: parseFloat(formData.pricePerSqFt) || 0,
      inventoryAvailable: formData.inventoryAvailable,
      landOwnershipType: formData.landOwnershipType,
      fsi: parseFloat(formData.fsi),
      latitude: parseFloat(formData.latitude),
      longitude: parseFloat(formData.longitude),
      distanceFromPune: parseFloat(formData.distanceFromPune),
      images: images.filter(img => img.trim() !== ""),
      amenities: amenities.filter(amenity => amenity.trim() !== ""),
      connectivity: {
        nearestHighway: formData.nearestHighway,
        nearestSchool: formData.nearestSchool,
        nearestHospital: formData.nearestHospital,
        nearestMarket: formData.nearestMarket,
      },
      description: formData.description,
    };

    if (editingProperty) {
      updateMutation.mutate({ id: editingProperty.id, data: propertyData });
    } else {
      createMutation.mutate(propertyData);
    }
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const addImage = () => setImages([...images, ""]);
  const removeImage = (index: number) => setImages(images.filter((_, i) => i !== index));
  const updateImage = (index: number, value: string) => {
    const newImages = [...images];
    newImages[index] = value;
    setImages(newImages);
  };

  const addAmenity = () => setAmenities([...amenities, ""]);
  const removeAmenity = (index: number) => setAmenities(amenities.filter((_, i) => i !== index));
  const updateAmenity = (index: number, value: string) => {
    const newAmenities = [...amenities];
    newAmenities[index] = value;
    setAmenities(newAmenities);
  };

  const filteredProperties = properties.filter(property =>
    property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.developer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container px-4 py-20 text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container px-4 py-20 text-center max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-4">Admin Access Required</h1>
          <p className="text-muted-foreground mb-6">
            You need to be signed in to access the admin panel.
          </p>
          <Button onClick={() => navigate("/login")}>Go to Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12">
        <div className="container px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Property Management</h1>
              <p className="text-muted-foreground">
                Manage all RERA-verified properties in the database
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  resetForm();
                  setShowBrochureUpload(true);
                  setIsFormOpen(true);
                }}
              >
                <FileUp className="h-4 w-4 mr-2" />
                Upload Brochure
              </Button>
              <Button onClick={() => {
                resetForm();
                setShowBrochureUpload(false);
                setIsFormOpen(true);
              }}>
                <Plus className="h-4 w-4 mr-2" />
                Add Manually
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or developer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Properties List */}
          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
              <p>Loading properties...</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredProperties.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">No properties found</p>
                  </CardContent>
                </Card>
              ) : (
                filteredProperties.map((property) => (
                  <Card key={property.id}>
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-2">
                            <div className="flex-1">
                              <h3 className="text-xl font-bold mb-1">{property.name}</h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                {property.developer} • {property.location}
                              </p>
                            </div>
                            {property.reraVerified ? (
                              <Badge className="bg-verified text-verified-foreground">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                RERA Verified
                              </Badge>
                            ) : (
                              <Badge variant="secondary">
                                <XCircle className="h-3 w-3 mr-1" />
                                Non-RERA
                              </Badge>
                            )}
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">RERA Number</p>
                              <p className="font-medium">{property.reraNumber}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Plot Size</p>
                              <p className="font-medium">
                                {property.plotSizeStart} - {property.plotSizeEnd}
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Price Range</p>
                              <p className="font-medium">
                                {property.priceStart > 0
                                  ? `₹${(property.priceStart / 100000).toFixed(1)}L - ₹${(property.priceEnd / 100000).toFixed(1)}L`
                                  : 'Price on request'}
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Distance</p>
                              <p className="font-medium">{property.distanceFromPune} km from Pune</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => loadPropertyToForm(property)}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeletePropertyId(property.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Add/Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={(open) => {
        setIsFormOpen(open);
        if (!open) {
          resetForm();
          setShowBrochureUpload(false);
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProperty ? 'Edit Property' : showBrochureUpload ? 'Upload Project Brochure' : 'Add New Property'}
            </DialogTitle>
            <DialogDescription>
              {editingProperty
                ? 'Update the property details below'
                : showBrochureUpload
                ? 'Upload a brochure to automatically extract project details'
                : 'Fill in the details to add a new property to the database'}
            </DialogDescription>
          </DialogHeader>

          {/* Show Brochure Upload or Form */}
          {showBrochureUpload && !editingProperty ? (
            <BrochureUpload
              onDataExtracted={handleBrochureDataExtracted}
              onClose={() => setShowBrochureUpload(false)}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Basic Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Project Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="developer">Developer *</Label>
                  <Input
                    id="developer"
                    value={formData.developer}
                    onChange={(e) => setFormData({ ...formData, developer: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="reraNumber">RERA Number *</Label>
                  <div className="flex gap-2">
                    <Input
                      id="reraNumber"
                      value={formData.reraNumber}
                      onChange={(e) => {
                        setFormData({ ...formData, reraNumber: e.target.value });
                        setReraVerificationStatus(null);
                      }}
                      required
                      className={
                        reraVerificationStatus
                          ? reraVerificationStatus.verified
                            ? "border-green-500"
                            : "border-red-500"
                          : ""
                      }
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleVerifyRera}
                      disabled={isVerifyingRera || !formData.reraNumber}
                    >
                      {isVerifyingRera ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          <Shield className="h-4 w-4 mr-2" />
                          Verify RERA
                        </>
                      )}
                    </Button>
                  </div>
                  {reraVerificationStatus && (
                    <p
                      className={`text-sm mt-1 ${
                        reraVerificationStatus.verified
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {reraVerificationStatus.verified ? (
                        <span className="flex items-center">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          {reraVerificationStatus.message}
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <XCircle className="h-4 w-4 mr-1" />
                          {reraVerificationStatus.message}
                        </span>
                      )}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="reraVerified"
                  checked={formData.reraVerified}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, reraVerified: checked === true })
                  }
                  disabled
                />
                <Label htmlFor="reraVerified" className="text-muted-foreground">
                  RERA Verified (Auto-verified via API)
                </Label>
              </div>
            </div>

            {/* Plot Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Plot Details</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="numberOfPlots">Number of Plots</Label>
                  <Input
                    id="numberOfPlots"
                    value={formData.numberOfPlots}
                    onChange={(e) => setFormData({ ...formData, numberOfPlots: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="totalProjectSize">Total Project Size</Label>
                  <Input
                    id="totalProjectSize"
                    placeholder="e.g., 25 acres"
                    value={formData.totalProjectSize}
                    onChange={(e) => setFormData({ ...formData, totalProjectSize: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="plotSizeStart">Plot Size Start</Label>
                  <Input
                    id="plotSizeStart"
                    placeholder="e.g., 1250 sq ft"
                    value={formData.plotSizeStart}
                    onChange={(e) => setFormData({ ...formData, plotSizeStart: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="plotSizeEnd">Plot Size End</Label>
                  <Input
                    id="plotSizeEnd"
                    placeholder="e.g., 2500 sq ft"
                    value={formData.plotSizeEnd}
                    onChange={(e) => setFormData({ ...formData, plotSizeEnd: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Pricing</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="priceStart">Starting Price (₹) *</Label>
                  <Input
                    id="priceStart"
                    type="number"
                    value={formData.priceStart}
                    onChange={(e) => setFormData({ ...formData, priceStart: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="priceEnd">Ending Price (₹) *</Label>
                  <Input
                    id="priceEnd"
                    type="number"
                    value={formData.priceEnd}
                    onChange={(e) => setFormData({ ...formData, priceEnd: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="pricePerSqFt">Price per Sq Ft (₹) *</Label>
                  <Input
                    id="pricePerSqFt"
                    type="number"
                    value={formData.pricePerSqFt}
                    onChange={(e) => setFormData({ ...formData, pricePerSqFt: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Property Details</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="inventoryAvailable">Inventory Status</Label>
                  <Input
                    id="inventoryAvailable"
                    placeholder="e.g., Limited plots available"
                    value={formData.inventoryAvailable}
                    onChange={(e) => setFormData({ ...formData, inventoryAvailable: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="landOwnershipType">Land Ownership Type</Label>
                  <Input
                    id="landOwnershipType"
                    placeholder="e.g., Freehold"
                    value={formData.landOwnershipType}
                    onChange={(e) => setFormData({ ...formData, landOwnershipType: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="fsi">FSI *</Label>
                  <Input
                    id="fsi"
                    type="number"
                    step="0.01"
                    value={formData.fsi}
                    onChange={(e) => setFormData({ ...formData, fsi: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="distanceFromPune">Distance from Pune (km) *</Label>
                  <Input
                    id="distanceFromPune"
                    type="number"
                    value={formData.distanceFromPune}
                    onChange={(e) => setFormData({ ...formData, distanceFromPune: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Location Coordinates */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Location Coordinates</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude *</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="longitude">Longitude *</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Connectivity */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Connectivity</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nearestHighway">Nearest Highway</Label>
                  <Input
                    id="nearestHighway"
                    value={formData.nearestHighway}
                    onChange={(e) => setFormData({ ...formData, nearestHighway: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="nearestSchool">Nearest School</Label>
                  <Input
                    id="nearestSchool"
                    value={formData.nearestSchool}
                    onChange={(e) => setFormData({ ...formData, nearestSchool: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="nearestHospital">Nearest Hospital</Label>
                  <Input
                    id="nearestHospital"
                    value={formData.nearestHospital}
                    onChange={(e) => setFormData({ ...formData, nearestHospital: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="nearestMarket">Nearest Market</Label>
                  <Input
                    id="nearestMarket"
                    value={formData.nearestMarket}
                    onChange={(e) => setFormData({ ...formData, nearestMarket: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Images</h3>
                <Button type="button" variant="outline" size="sm" onClick={addImage}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Image
                </Button>
              </div>

              {images.map((image, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => updateImage(index, e.target.value)}
                  />
                  {images.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeImage(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Amenities</h3>
                <Button type="button" variant="outline" size="sm" onClick={addAmenity}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Amenity
                </Button>
              </div>

              {amenities.map((amenity, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder="Amenity"
                    value={amenity}
                    onChange={(e) => updateAmenity(index, e.target.value)}
                  />
                  {amenities.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeAmenity(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Description</h3>
              <Textarea
                id="description"
                placeholder="Enter project description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={5}
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowPreview(true)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {(createMutation.isPending || updateMutation.isPending) && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {editingProperty ? 'Update Property' : 'Create Property'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  resetForm();
                  setIsFormOpen(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletePropertyId} onOpenChange={() => setDeletePropertyId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the property
              from the database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deletePropertyId) {
                  handleDelete(deletePropertyId);
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Property Preview</DialogTitle>
            <DialogDescription>
              This is how your property will appear to users on the website
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <ProjectCard project={createPreviewProject()} />
          </div>
          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowPreview(false)}
              className="flex-1"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                setShowPreview(false);
                // Focus remains on form for any final edits
              }}
              className="flex-1"
            >
              Continue Editing
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
