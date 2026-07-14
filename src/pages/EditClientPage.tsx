import { IonButton, IonInput } from "@ionic/react";
import { useEffect, useState } from "react";
import {  useHistory, useParams } from "react-router";
import { ClientsService } from "../services/ClientsService";

export default function EditClientPage (){

    const [client,setClient] = useState({name: "", email:"", phone:""});
    const  {id} = useParams<{id:string}>();
    const history = useHistory();

    const loadClient = async () => {
        const dato  = await ClientsService.getClient(Number(id));
         setClient(dato);
    }

    useEffect ( () => {
         loadClient();
    },[]);

    const update = async () => {
        await ClientsService.updateClient(Number(id),client);
        history.push('/clients');
    }


    return (
         <div>
            <h2>Actualizar Cliente</h2>
            <p>`El cliente a modificar es el ${id}`</p>
            <IonInput value={id}></IonInput>
            <IonInput value={client.name} onIonChange={(e) => setClient({ ...client, name: e.detail.value ?? "" })}></IonInput>
            <IonInput value={client.email} onIonChange={(e) => setClient({ ...client, email: e.detail.value ?? "" })} ></IonInput>
            <IonInput value={client.phone} onIonChange={(e) => setClient({ ...client, phone: e.detail.value ?? "" })}></IonInput>
            <IonButton onClick={update}>Actualizar</IonButton>
         </div>

    );

}