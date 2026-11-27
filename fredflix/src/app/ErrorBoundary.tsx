import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      message: '',
    };
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Unhandled rendering error:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="fatal-error-page">
          <div className="fatal-error-card">
            <p className="fatal-error-kicker">FredFlix Error Boundary</p>
            <h1>Something broke while rendering this page.</h1>
            <p>{this.state.message || 'Unexpected rendering error.'}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="button button-primary"
            >
              Reload FredFlix
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
