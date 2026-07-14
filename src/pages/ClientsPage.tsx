import { useEffect, useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { Client } from "../interfaces/Client";
import { useHistory } from "react-router";
import { IonButton } from "@ionic/react";



export default function ClientsPage() {
  const history = useHistory();

  const [clients, setClients] = useState<Client[]>([]);

  const loadClients = async () => {
    const datos = await ClientsService.getClients();
    setClients(datos);
  };

  useEffect(() => {
    loadClients();
  }, []);

  /*
  const editar = async() => {
     history.push('/editar');
  }
  */

  return (
    <div className="container mt-4">
      <h2>Tabla de clientes</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {
            clients.map(
              (cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.name}</td>
                  <td>{cliente.email}</td>
                  <td>
                    <IonButton routerLink={`/editar/${cliente.id}`}>Editar</IonButton>
                  </td>
                </tr>
              ) // Funcion de flecha
            ) // map()
          }
        </tbody>
      </table>
    </div>
  ); //Fin return
} // Fin de ClientsPage()
