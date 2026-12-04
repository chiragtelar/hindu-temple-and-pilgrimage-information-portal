"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

interface ErrorFallbackProps {
  onRetry?: () => void;
}

export function ErrorFallback({ onRetry }: ErrorFallbackProps) {
  const t = useTranslations("Errors");
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-card border border-border bg-white px-6 py-14 text-center"
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-error/10 text-error">
        <TriangleAlert className="size-7" aria-hidden="true" />
      </span>
      <h2 className="font-heading text-xl font-semibold text-primary-text">{t("title")}</h2>
      <p className="max-w-md text-sm text-secondary-text">{t("description")}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {onRetry && <Button onClick={onRetry}>{t("retry")}</Button>}
        <Button asChild variant="outline">
          <Link href="/">{t("goHome")}</Link>
        </Button>
      </div>
    </div>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Client error boundary for isolating failures in a section of the page. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  private reset = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <ErrorFallback onRetry={this.reset} />;
    }
    return this.props.children;
  }
}
