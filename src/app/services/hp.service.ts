import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HpService {

  constructor() { }

  async getCharacter(id: string) {
    try {
      const response = await fetch(`https://hp-api.onrender.com/api/character/${id}`);
      const data = await response.json();
      return data && data.length > 0 ? data[0] : null;
    } catch (error) {
      return null;
    }
  }

  async getRealLocationWithAPI(): Promise<any> {
    return new Promise((resolve, reject) => {
      // Agregamos un timeout por si el GPS del cel/compu tarda mucho
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`, {
            headers: { 'User-Agent': 'AppHarryPotter_Estudiante' } // Evita el bloqueo 403
          });
          const data = await response.json();
          resolve(data);
        } catch (error) {
          reject("Error en Nominatim: " + error);
        }
      }, (err) => reject("Error de GPS: " + err.message), 
      { enableHighAccuracy: true, timeout: 5000 });
    });
  }

  async getWeatherByCoords(lat: number, lon: number) {
    const apiKey = '469c402ebf0e31363f4503f305b47de5'; 
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}&lang=es`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      // Si te sale error 429 o 401, aquí lo atrapamos
      if (!response.ok) {
        console.error("Respuesta API Clima no OK:", data.message);
        return null; 
      }
      
      return data;
    } catch (error) {
      console.error("Error de conexión con OpenWeather:", error);
      return null;
    }
  }

  async getnewsbycategory(category: string) {
  try {
    const apiKey = "b744fe41d7824372abbd03c68c3d556f";
    const url = `https://newsapi.org/v2/everything?q=Harry+Potter&language=en&sortBy=relevancy&apiKey=${apiKey}`;
    
    const response = await fetch(url, {
      headers: {
        'X-Api-Key': apiKey 
      }
    });

    const data = await response.json();
    console.log("Respuesta de la API:", data);

    return data.articles || [];
    
  } catch (error) {
    console.error("Error de red:", error);
    return [];
  }
}
}