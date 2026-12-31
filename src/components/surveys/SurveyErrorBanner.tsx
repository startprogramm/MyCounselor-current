import React from 'react';
import Button from '@/components/ui/Button';

export const SURVEYS_LOAD_ERROR =
  "Couldn't load surveys. This is a connection problem, not missing data. If it continues, sign in again.";

interface SurveyErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export default function SurveyErrorBanner({ message, onRetry }: SurveyErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg"
    >
      <p className="text-sm text-destructive font-medium">{message}</p>
      {onRetry && (
        <Button type="button" variant="outline" size="sm" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
