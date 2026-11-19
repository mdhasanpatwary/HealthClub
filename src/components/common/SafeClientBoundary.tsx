"use client";

import { Component, ReactNode, ErrorInfo } from "react";
import { telemetry } from "@/lib/telemetry";
import { handleChunkErrorAutoRecovery } from "@/lib/chunkErrorRecovery";

interface SafeClientBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  boundaryName?: string;
  silent?: boolean;
}

interface SafeClientBoundaryState {
  hasError: boolean;
}

/**
 * Lightweight Client Component Error Boundary.
 * Catches isolated client-side runtime errors or missing dynamic chunks
 * in non-essential UI widgets without crashing the host page layout.
 */
export class SafeClientBoundary extends Component<
  SafeClientBoundaryProps,
  SafeClientBoundaryState
> {
  constructor(props: SafeClientBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SafeClientBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    const recovered = handleChunkErrorAutoRecovery(error);
    if (recovered) return;

    if (!this.props.silent) {
      telemetry.captureException(error, {
        boundary: this.props.boundaryName || "SafeClientBoundary",
        componentStack: errorInfo.componentStack || undefined,
      });
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
