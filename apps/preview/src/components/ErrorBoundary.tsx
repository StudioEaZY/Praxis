import React from 'react';

interface ErrorBoundaryProps {
  fallback?: React.ReactNode;
  resetKey?: string;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Render error' };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            style={{
              padding: 14,
              borderRadius: 8,
              border: '1px dashed var(--praxis-border-strong)',
              background: 'var(--praxis-surface-inset)',
              fontSize: 12,
              color: 'var(--praxis-text-secondary)',
            }}
          >
            <strong>Context-bound Astryx primitive:</strong> {this.state.message}
          </div>
        )
      );
    }
    return this.props.children;
  }
}
