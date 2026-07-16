
import './EditClientPage.css';

import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter
} from "@ionic/react";
import { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router";
import { ClientsService } from "../services/ClientsService";


export default function EditClientPage() {
  const [client, setClient] = useState({ name: "", email: "", phone: "" , importe: 0.0});
  const { id } = useParams<{ id: string }>();
  const history = useHistory();


/*   useEffect(() => {
    loadClient();
  }, []); */



useIonViewWillEnter(()=>{
    loadClient();
});

  const loadClient = async () => {
    const dato = await ClientsService.getClient(Number(id));
    setClient(dato);
  };



  const update = async () => {
    await ClientsService.updateClient(Number(id), client);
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
        <div>
          <h2>Actualizar Cliente</h2>
          <p>`El cliente a modificar es el ${id}`</p>
          <IonInput value={id}></IonInput>
          <IonInput
            value={client.name}
            onIonChange={(e) =>
              setClient({ ...client, name: e.detail.value ?? "" })
            }
          ></IonInput>
          <IonInput
            value={client.email}
            onIonChange={(e) =>
              setClient({ ...client, email: e.detail.value ?? "" })
            }
          ></IonInput>
          <IonInput
            value={client.phone}
            onIonChange={(e) =>
              setClient({ ...client, phone: e.detail.value ?? "" })
            }
          ></IonInput>

           <IonInput
            value={client.importe}
            onIonChange={(e) =>
              setClient({ ...client, importe: Number(e.detail.value ?? "" )})
            }
          ></IonInput>

          <IonButton onClick={update}>Actualizar</IonButton>
        </div>
      </IonContent>
    </IonPage>
  ); // Cierra return
}


