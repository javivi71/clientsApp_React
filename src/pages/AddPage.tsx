import { useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { useHistory } from "react-router";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonToast,
} from "@ionic/react";
// import { useNavigate } from 'react-router-dom';  <- React Router 6

import "./AddPage.css";

export default function AddPage() {
  console.log("Nuevo cliente");
  const history = useHistory();
  const [client, setClient] = useState({
    name: "",
    email: "",
    phone: "",
    importe: 0.0,
  });

  const [showToast, setShowToast] = useState(false);
    

  const save = async () => {
    await ClientsService.addClient(client);
    setShowToast(true);
    // const navigate = useNavigate(); <- React Router 6
     history.push("/clients");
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

        <div className="card" style={{ width: "18rem" }}>
          <h2>Nuevo cliente</h2>
          <input
            placeholder="nombre"
            onChange={(e) => setClient({ ...client, name: e.target.value })}
          />
          <input
            placeholder="email"
            onChange={(e) => setClient({ ...client, email: e.target.value })}
          />
          <input
            placeholder="phone"
            onChange={(e) => setClient({ ...client, phone: e.target.value })}
          />
          <input
            placeholder="importe"
            onChange={(e) =>
              setClient({ ...client, importe: Number(e.target.value) })
            }
          />
          <button onClick={save}>Guardar</button>

          <IonToast
            isOpen={showToast}
            message="Cliente guardado"
            duration={2000}
          />

          <button className="btn btn-primary">
            <i className="bi bi-plus-circle"></i>
            Nuevo Cliente
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
}
