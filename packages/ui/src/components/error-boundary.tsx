'use client';

import * as React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './button';

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  fallback?: React.ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          className="rounded-2xl border border-nexus-danger/30 bg-nexus-surface p-8 text-center flex flex-col items-center justify-center space-y-3 shadow-card"
        >
          <div
            className="w-11 h-11 rounded-xl bg-nexus-danger-muted text-nexus-danger flex items-center justify-center"
            aria-hidden="true"
          >
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-md">
            <h2 className="text-base font-semibold text-nexus-text">
              {this.props.title ?? 'Something went wrong'}
            </h2>
            <p className="text-xs sm:text-sm text-nexus-muted">
              {this.props.description ??
                'This section encountered a rendering error. You can retry without reloading the full page.'}
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={this.handleRetry}>
            Try Again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
