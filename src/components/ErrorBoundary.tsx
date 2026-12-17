import { Component, type ErrorInfo, type ReactNode } from "react";
import { navigate } from "../router";

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-surface px-6">
          <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-card">
            <h1 className="text-2xl font-bold">Something went off course</h1>
            <p className="mt-2 text-muted">The page hit an unexpected error. Reload to start again.</p>
            <button
              onClick={() => {
                navigate("/");
                window.location.reload();
              }}
              className="mt-6 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
            >
              Back to home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
