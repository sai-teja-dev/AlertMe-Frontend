import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

/** Wraps the pages that need an account. After login, the person returns to the page they wanted. */
export default function RequireAuth() {
  const { status, retry } = useAuth();
  const location = useLocation();

  if (status === "signedIn") return <Outlet />;
  if (status === "signedOut") return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return (
    <div className="container">
      <div className="state-block">
        {status === "loading" ? (
          <><span className="spinner" /> &nbsp;Loading…</>
        ) : (
          <>
            <h3>AlertMe can't be reached</h3>
            <p>Check your connection, then try again.</p>
            <button className="btn btn-primary" onClick={retry}>Try again</button>
          </>
        )}
      </div>
    </div>
  );
}
