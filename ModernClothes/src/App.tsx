import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { HashRouter } from "react-router-dom";
import { AppRoutes } from "./routes";
import { ErrorState } from "./components/common/ErrorState";

class RootErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[ModernClothes] Unhandled UI error", error, info.componentStack);
  }
  render() {
    if (this.state.failed) {
      return <ErrorState text="Halaman tidak dapat ditampilkan. Muat ulang untuk mencoba lagi." onRetry={() => window.location.reload()} />;
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <RootErrorBoundary>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </RootErrorBoundary>
  );
}
