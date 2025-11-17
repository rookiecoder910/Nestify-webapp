import { Home, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface NotFoundPageProps {
  title?: string;
  description?: string;
  onGoHome?: () => void;
}

export function NotFoundPage({ 
  title = "Page Not Found", 
  description = "The page you're looking for doesn't exist.",
  onGoHome 
}: NotFoundPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
            <Home className="w-6 h-6 text-muted-foreground" />
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {onGoHome && (
            <Button onClick={onGoHome} className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Home
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}