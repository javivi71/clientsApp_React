import { Geolocation } from "@capacitor/geolocation";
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
  IonSpinner,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonViewWillEnter,
} from "@ionic/react";
import { AuthService } from "../services/AuthService";
import "./Clientes.css";

export default function ClientsPage() {
  const [showToast, setShowToast] = useState(false);
  const [search, setSearch] = useState("");

  const history = useHistory();
  const [isLogged, setIsLogged] = useState(false);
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


  const filteredClients = clients.filter((c) =>  c.name
         .toLowerCase()
         .includes(
           search.toLowerCase()
         )
  );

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

  const logout = async () => {
    try {
      await AuthService.logout();
      // Cambiar estado de logged
      setIsLogged(false);
      history.push("/login");
    } catch (error) {
      console.error(error);
      alert("Error cerrando sesión");
    }
  };

  const checkAuth = async () => {
    const logged = await AuthService.isAuthenticated();
    setIsLogged(logged);
  };

  const getLocation = async () => {
    const position = await Geolocation.getCurrentPosition();
    console.log(position.coords.latitude);
    console.log(position.coords.longitude);
  };

  useIonViewWillEnter(() => {
    loadClients();
    checkAuth();
    getLocation();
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

            {!isLogged && (
              <IonButton className="btn btn-primary" routerLink="/login">
                LogIn
              </IonButton>
            )}

            {isLogged && (
              <IonButton className="btn btn-danger" onClick={logout}>
                LogOut
              </IonButton>
            )}

            <input
              className="form-control"
              placeholder="Buscar"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />


          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Listado de Clientes"
          duration={2000}
        />

        <IonButton onClick={() => setShowToast(true)}>Mostrar Toast</IonButton>
        <div className="alert alert-primary">
          Total clientes: {clients.length}
        </div>

        {clients.length === 0 && (
          <div className="alert alert-info">No existen clientes.</div>
        )}

        <IonButton onClick={getLocation}>Obtener GPS</IonButton>

        <div className="container-fluid">
          <h2>Tabla de clientes</h2>

          <table className="table table-responsive ">
            <thead>
              <tr>
                {/* <th>ID</th> */}
                <th>Nombre</th>
                <th>Correo</th>
                <th>Importe de facturación</th>
                <th>Acciones</th>
                {/* <th>Importe</th> */}
              </tr>
            </thead>
            <tbody>
              {
                /* currentClients.map( */
                filteredClients.map(
                  (cliente) => (
                    <tr key={cliente.id}>
                      {/* <td>{cliente.id}</td> */}
                      <td>{cliente.name}</td>
                      <td>{cliente.email}</td>
                      <td>{Number(cliente.importe)}</td>
                      <td>
                        <IonButton
                          className="actions-column"
                          routerLink={`/editar/${cliente.id}`}
                        >
                          Editar
                        </IonButton>

                        {isLogged && (
                          <IonButton
                            className="btn btn-danger actions-column"
                            onClick={() => deleteClient(Number(cliente.id))}
                          >
                            Eliminar
                          </IonButton>
                        )}
                      </td>
                    </tr>
                  ), // Funcion de flecha
                ) // map()
              }
            </tbody>
          </table>

          <div className="d-none d-md-block">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">First</th>
                  <th scope="col">Last</th>
                  <th scope="col">Handle</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1</th>
                  <td>Mark</td>
                  <td>Otto</td>
                  <td>@mdo</td>
                </tr>
                <tr>
                  <th scope="row">2</th>
                  <td>Jacob</td>
                  <td>Thornton</td>
                  <td>@fat</td>
                </tr>
                <tr>
                  <th scope="row">3</th>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="d-block d-md-none">
            <div className="card" style={{ width: "18rem" }}>
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card content.
                </p>
                <a href="#" className="btn btn-primary">
                  Go somewhere
                </a>
              </div>
            </div>
          </div>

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
