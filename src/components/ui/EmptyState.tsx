import React from "react";
import { MoliCompanion, type MoliExpression } from "@/components/brand/MoliCompanion";

interface EmptyStateProps {
  expression?: MoliExpression;
  bubble: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  expression = "confused",
  bubble,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="moli-card p-8 sm:p-10 text-center space-y-4">
      <MoliCompanion
        expression={expression}
        bubble={bubble}
        size="md"
        bubblePosition="top"
      />
      {description && (
        <p className="text-xs sm:text-sm text-[#783C48]/80 max-w-md mx-auto">
          {description}
        </p>
      )}
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}
