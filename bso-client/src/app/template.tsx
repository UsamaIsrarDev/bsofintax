// A template re-mounts on every navigation, so each page gets a route transition whose
// strength follows the active site style (see .route-enter in globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="route-enter">{children}</div>;
}
