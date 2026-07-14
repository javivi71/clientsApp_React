import { useState } from "react";
import { ClientsService } from "../services/ClientsService";
import { useHistory } from "react-router";
// import { useNavigate } from 'react-router-dom';  <- React Router 6


export default function AddPage (){
    console.log("Nuevo cliente");
    const history = useHistory();
    const [client, setClient] = useState({name:'',email:'',phone:''})

const save = async () => {
    await ClientsService.addClient(client);
    // const navigate = useNavigate(); <- React Router 6
    history.push('/clients');

};

    return(
        <div>
            <h2>Nuevo cliente</h2>
            <input onChange={(e) => setClient({...client, name:e.target.value})}/>
            <input onChange={(e) => setClient({...client, email:e.target.value})}/>
            <input onChange={(e) => setClient({...client, phone:e.target.value})}/>

            <button onClick={save}>Guardar</button>
        </div>
    );
}

