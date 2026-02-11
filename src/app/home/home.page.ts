import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonInput, IonButton, IonIcon } from '@ionic/angular/standalone';
import { HpService } from '../services/hp.service';
import { ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, IonIcon, IonButton, IonInput, IonItem, IonLabel, IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {
  constructor(private hpService: HpService) {
    addIcons({ newspaperOutline: add });
  }

  ngOnInit() {
    //Cargar la info del clima 
    this.obtenerInformacionInicial();

    //Botón de búsqueda
    const btn = document.getElementById('btn-enviar');
    if (btn){
      btn.onclick = () => {
        this.buscarPersonaje();
    }
  }
  }

  async obtenerInformacionInicial() {
  try {
    // Obtenemos la ubicación real desde el servicio
    const dataUbicacion: any = await this.hpService.getRealLocationWithAPI();
    const { lat, lon } = dataUbicacion;
    const clima: any = await this.hpService.getWeatherByCoords(lat, lon);

    const climaEl = document.getElementById('clima-texto');
    if (climaEl && clima && clima.main) {
      climaEl.innerText = ` | ${Math.round(clima.main.temp)}°C`;
    }

    const iconoElemento = document.getElementById('clima-icono') as HTMLImageElement;
    if (clima && clima.weather && clima.weather[0]) {
    const iconoElemento = document.getElementById('clima-icono') as HTMLImageElement;
    if (iconoElemento) {
        iconoElemento.src = `https://openweathermap.org/img/wn/${clima.weather[0].icon}.png`;
    }
    } else {
    console.warn("No hay datos de icono porque el clima es null");
    }

    const nombreLugar = dataUbicacion.address.city || 
                    dataUbicacion.address.town || 
                    dataUbicacion.address.village || 
                    dataUbicacion.address.suburb || 
                    dataUbicacion.address.neighbourhood || 
                    dataUbicacion.address.county || 
                    dataUbicacion.address.city_district || 
                    "Calvillo"; // Valor por defecto si no se encuentra ninguna
    const lugarEl = document.getElementById('lugar-nombre');
    if (lugarEl) {
      lugarEl.innerText = nombreLugar;
    }
    // ACTUALIZAR CLIMA: Ponemos la temperatura y el icono
    console.log("Datos cargados: ", nombreLugar, clima.main.temp);

  } catch (error) {
    console.error("Error al cargar datos iniciales", error);
  }
}

  async buscarPersonaje() {
    const input = document.getElementById('input-id') as HTMLInputElement;
    const id = input.value.trim(); //Se almacena el valor del input
    
    if (!id) {
      alert('Por favor, ingresa un ID de personaje.');
      return;
    }

      const personaje= await this.hpService.getCharacter(id);

      if (personaje) {
    const tabla = document.getElementById('tabla-hp');
    const fila = document.createElement('tr');

    // Insertamos los datos del personaje
    fila.innerHTML = `
  <td>
    <img src="${personaje.image || 'https://via.placeholder.com/50'}" 
         style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1px solid #c5a059;">
  </td>
  <td style="font-weight: 500;">${personaje.name}</td>
  <td style="color: #666;">${personaje.house || 'Desconocida'}</td>
  <td>
    <button class="btn-borrar">Remover</button>
  </td>
`;

    // Lógica para el botón borrar de esta fila específica
    fila.querySelector('.btn-borrar')?.addEventListener('click', () => {
      fila.remove();
    });

    tabla?.appendChild(fila);
    input.value = ''; // Limpiar el buscador
  } else {
    alert("No se encontró el personaje con ese ID");
  }
    }
  }
