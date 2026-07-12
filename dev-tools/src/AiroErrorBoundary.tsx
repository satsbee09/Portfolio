import { Component, type ErrorInfo, type ReactNode } from 'react';

interface AiroErrorBoundaryProps {
  children: ReactNode;
  captureGlobalErrors?: boolean;
}

interface AiroErrorBoundaryState {
  hasError: boolean;
}

class AiroErrorBoundary extends Component<AiroErrorBoundaryProps, AiroErrorBoundaryState> {
  state: AiroErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Intentionally ignored; this fallback boundary keeps builds and local runs working
    // even when the optional dev-tools package is not present.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="p-6 text-sm text-red-600">
          Something went wrong. Please refresh the page and try again.
        </div>
      );
    }

    return this.props.children;
  }
}

export default AiroErrorBoundary;
