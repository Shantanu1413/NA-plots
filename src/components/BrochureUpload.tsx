import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, FileText, Loader2, CheckCircle, AlertCircle, X } from "lucide-react";
import { parseBrochure, type ParsedProjectData } from "@/services/brochureParser";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface BrochureUploadProps {
  onDataExtracted: (data: ParsedProjectData) => void;
  onClose: () => void;
}

const BrochureUpload = ({ onDataExtracted, onClose }: BrochureUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseResult, setParseResult] = useState<{
    success: boolean;
    data?: ParsedProjectData;
    message: string;
  } | null>(null);
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file type
      const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
      if (!validTypes.includes(selectedFile.type)) {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF or image file (PNG, JPG, JPEG)",
          variant: "destructive",
        });
        return;
      }

      // Validate file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please upload a file smaller than 10MB",
          variant: "destructive",
        });
        return;
      }

      setFile(selectedFile);
      setParseResult(null);
    }
  };

  const handleParse = async () => {
    if (!file) {
      toast({
        title: "No File Selected",
        description: "Please select a brochure file first",
        variant: "destructive",
      });
      return;
    }

    setIsParsing(true);

    try {
      const result = await parseBrochure(file);

      setParseResult(result);

      if (result.success && result.data) {
        toast({
          title: "Brochure Parsed Successfully",
          description: `Extracted data with ${result.data._extraction_confidence?.toFixed(0)}% confidence`,
        });
      } else {
        toast({
          title: "Parsing Failed",
          description: result.message || "Could not extract data from brochure",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to parse brochure. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsParsing(false);
    }
  };

  const handleUseData = () => {
    if (parseResult?.data) {
      onDataExtracted(parseResult.data);
      toast({
        title: "Data Applied",
        description: "Brochure data has been added to the form. Please review and complete.",
      });
      onClose();
    }
  };

  return (
    <Card className="w-full">
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Upload Project Brochure</h3>
              <p className="text-sm text-muted-foreground">
                Upload a PDF or image to automatically extract project details
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label htmlFor="brochure-file">Select Brochure File</Label>
            <div className="flex gap-2">
              <input
                id="brochure-file"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileSelect}
                className="hidden"
              />
              <label
                htmlFor="brochure-file"
                className="flex-1 flex items-center justify-center px-4 py-8 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors"
              >
                <div className="text-center">
                  {file ? (
                    <>
                      <FileText className="h-12 w-12 mx-auto mb-2 text-primary" />
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(file.size / 1024).toFixed(0)} KB
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm font-medium">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, PNG, JPG (max 10MB)
                      </p>
                    </>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* Parse Button */}
          {file && !parseResult && (
            <Button
              onClick={handleParse}
              disabled={isParsing}
              className="w-full"
            >
              {isParsing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Parsing Brochure...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4 mr-2" />
                  Extract Data from Brochure
                </>
              )}
            </Button>
          )}

          {/* Results */}
          {parseResult && (
            <div className="space-y-3">
              <div
                className={`p-4 rounded-lg border ${
                  parseResult.success
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-start gap-2">
                  {parseResult.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      {parseResult.success ? "Data Extracted Successfully" : "Extraction Failed"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {parseResult.message}
                    </p>
                  </div>
                </div>
              </div>

              {parseResult.success && parseResult.data && (
                <>
                  {/* Extracted Data Summary */}
                  <div className="p-4 bg-muted rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">Extracted Fields:</p>
                      <Badge variant="secondary">
                        {parseResult.data._extraction_confidence?.toFixed(0)}% Confidence
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {parseResult.data.name && (
                        <div>
                          <span className="text-muted-foreground">Name:</span>
                          <span className="ml-1 font-medium">{parseResult.data.name}</span>
                        </div>
                      )}
                      {parseResult.data.developer && (
                        <div>
                          <span className="text-muted-foreground">Developer:</span>
                          <span className="ml-1 font-medium">{parseResult.data.developer}</span>
                        </div>
                      )}
                      {parseResult.data.reraNumber && (
                        <div>
                          <span className="text-muted-foreground">RERA:</span>
                          <span className="ml-1 font-medium">{parseResult.data.reraNumber}</span>
                        </div>
                      )}
                      {parseResult.data.location && (
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <span className="ml-1 font-medium">{parseResult.data.location}</span>
                        </div>
                      )}
                      {parseResult.data.amenities.length > 0 && (
                        <div className="col-span-2">
                          <span className="text-muted-foreground">Amenities:</span>
                          <span className="ml-1 font-medium">
                            {parseResult.data.amenities.length} found
                          </span>
                        </div>
                      )}
                      {parseResult.data.images.length > 0 && (
                        <div className="col-span-2">
                          <span className="text-muted-foreground">Images:</span>
                          <span className="ml-1 font-medium">
                            {parseResult.data.images.length} extracted
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Extracted Images Preview */}
                  {parseResult.data.images.length > 0 && (
                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <p className="text-sm font-semibold">Extracted Images:</p>
                      <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                        {parseResult.data.images.map((img, idx) => (
                          <div key={idx} className="relative aspect-video bg-background rounded overflow-hidden border">
                            <img
                              src={img}
                              alt={`Extracted ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button onClick={handleUseData} className="flex-1">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Use This Data
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFile(null);
                        setParseResult(null);
                      }}
                    >
                      Try Another File
                    </Button>
                  </div>
                </>
              )}

              {/* Retry button for failed parse */}
              {!parseResult.success && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setFile(null);
                    setParseResult(null);
                  }}
                  className="w-full"
                >
                  Try Another File
                </Button>
              )}
            </div>
          )}

          {/* Info Box */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-900">
              <strong>💡 Tip:</strong> For best results, upload a clear, high-quality brochure
              with the project details visible. The system will automatically extract RERA number,
              prices, amenities, and more.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BrochureUpload;
