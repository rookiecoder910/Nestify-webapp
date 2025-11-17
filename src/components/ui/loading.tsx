import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  className?: string;
}

export function LoadingSpinner({ size = 24, className = "" }: LoadingSpinnerProps) {
  return (
    <Loader2 
      className={`animate-spin ${className}`} 
      size={size} 
    />
  );
}

export function LoadingPage({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size={32} className="mx-auto mb-4" />
        <div className="text-muted-foreground">{message}</div>
      </div>
    </div>
  );
}