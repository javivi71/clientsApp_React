import { Redirect, Route } from "react-router-dom";
import { AuthService } from "./services/AuthService";
// import { AuthService } from "./services/AuthService";

export default async function ProtectedRoutes({
  component: Component,
  ...rest
}: any) {
  return (
    <Route
      {...rest}
      render={async (props) => {
        // const session = localStorage.getItem("supabase.auth.token");
        const session = await AuthService.isAuthenticated();
        // const session = AuthService.getSession();
        return session ? <Component {...props} /> : <Redirect to="/login" />;
      }}
    />
  );
}
