import { IonButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>


      <IonHeader>
        <IonToolbar>
          <IonTitle>Novedades</IonTitle>

          <IonButtons className='navbar navbar-expand-lg bg-body-tertiary' slot="end">
             <IonButton routerLink='/'>Inicio </IonButton>
             <IonButton routerLink='/clients'>Clientes </IonButton>
             <IonButton routerLink='/nuevo'>Añadir Cliente </IonButton>
          </IonButtons>
        </IonToolbar>

      </IonHeader>


      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ExploreContainer />
      </IonContent>

    </IonPage>
  );
};

export default Home;
