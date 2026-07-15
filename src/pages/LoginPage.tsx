import { useState } from "react";
import { useHistory } from "react-router";
import { AuthService } from "../services/AuthService";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
} from "@ionic/react";

export default function LoginPage() {
  const history = useHistory();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await AuthService.login(email, password);
      history.push("/clients");
    } catch {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Novedades</IonTitle>

          <IonButtons
            className="navbar navbar-expand-lg bg-body-tertiary"
            slot="end"
          >
            <IonButton routerLink="/">Inicio </IonButton>
            <IonButton routerLink="/clients">Clientes </IonButton>
            <IonButton routerLink="/nuevo">Añadir Cliente </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div>
          <h2>Alta de usuario/</h2>
          <input
            placeholder="email"
            onChange={(e) => setEmail( e.target.value )}
          />
          <input
            placeholder="contraseña"
            onChange={(e) => setPassword( e.target.value )}
          />
          <button onClick={login}>Iniciar sesión</button>
        </div>
      </IonContent>
    </IonPage>
  );
}
