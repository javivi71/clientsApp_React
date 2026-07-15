import { useEffect, useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { Client } from "../interfaces/Client";
import { useHistory } from "react-router";
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from "@ionic/react";

export default function ClientsPage() {
  const history = useHistory();
  const [clients, setClients] = useState<Client[]>([]);

  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const currentClients = clients.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(clients.length / recordsPerPage);
  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  // Fin de paginación

  const loadClients = async () => {
    const datos = await ClientsService.getClients();
    setClients(datos);
  };

  const deleteClient = async (id: number) => {
    const confirmDelete = window.confirm("¿Desea eliminar este cliente?");
    if (!confirmDelete) {
      return;
    }
    await ClientsService.deleteClient(id);
    loadClients();
  }; // Fin deleteClient()

  useIonViewWillEnter(() => {
    loadClients();
  }, []);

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

        <div className="container mt-4">
          <h2>Tabla de clientes</h2>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Importe de facturación</th>
                <th colSpan={2}>Acciones</th>
                <th>Importe</th>
              </tr>
            </thead>
            <tbody>
              {
                currentClients.map(
                  (cliente) => (
                    <tr key={cliente.id}>
                      <td>{cliente.id}</td>
                      <td>{cliente.name}</td>
                      <td>{cliente.email}</td>
                      <td>{cliente.importe}</td>
                      <td colSpan={2}>
                        <IonButton routerLink={`/editar/${cliente.id}`}>
                          Editar
                        </IonButton>
                      </td>

                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteClient(Number(cliente.id))}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ), // Funcion de flecha
                ) // map()
              }
            </tbody>
          </table>

          <div className="d-flex justify-content-center mt-3">
            {pageNumbers.map((page) => (
              <button
                key={page}
                className={
                  page === currentPage
                    ? "btn btn-primary mx-1"
                    : "btn btn-outline-primary mx-1"
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </IonContent>
    </IonPage>
  ); //Fin return
} // Fin de ClientsPage()
