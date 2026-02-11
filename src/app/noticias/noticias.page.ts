import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HpService } from '../services/hp.service';
import {addIcons} from 'ionicons';
import {flashlightOutline, arrowForwardOutline} from 'ionicons/icons';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-noticias',
  templateUrl: './noticias.page.html',
  styleUrls: ['./noticias.page.scss'],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [IonBackButton, IonIcon, IonButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class NoticiasPage implements OnInit {

  noticias: any[] = [];

  constructor(private hpService: HpService) {
    addIcons({ flashlightOutline, arrowForwardOutline });
  }

 async ngOnInit() {
  const data = await this.hpService.getnewsbycategory('entertainment'); // Prueba 'technology' que siempre tiene datos
  
  if (data && data.length > 0) {
    this.noticias = data; 
    console.log("¡Noticias cargadas!", this.noticias);
  } else {
    console.warn("Sigue llegando vacío. Revisa la pestaña 'Network' en DevTools.");
  }
}
}
