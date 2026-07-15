import { Redirect, Route } from "react-router-dom";
import { AuthService } from "./services/AuthService";

export default function ProtectedRoutes({
  component: Component,
  ...rest
}: any) {
  return (
    <Route
      {...rest}
      render={(props) => {
         const session = localStorage.getItem("supabase.auth.token");
        // const session = AuthService.getSession();
        return session ? <Component {...props} /> : <Redirect to="/login" />;
      }}
    />
  );
}
