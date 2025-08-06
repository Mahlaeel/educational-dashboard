import { AfterViewInit, Component } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements AfterViewInit {

  user: any = localStorage.getItem('user');
  tenant: any = localStorage.getItem('tenant');

  admin = {
    institute: JSON.parse(this.user),
    tenant: JSON.parse(this.tenant)
  };


  institute = {
    name: this.admin.tenant.name,
    description: this.admin.institute.institute.description,
    email: 'contact@techinstitute.edu.sa',
    phone: '920012345',
    address: this.admin.institute.institute.location,
    workingHours: this.admin.institute.institute.workingHours,
    website: 'https://techinstitute.edu.sa',
    logo: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    location: {
      lat: this.admin.tenant.address.lat,
      lng: this.admin.tenant.address.lng
    }
  };

  private map: L.Map | undefined;

  private initMap(): void {
        const defaultIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });

    L.Marker.prototype.options.icon = defaultIcon;

    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
      console.error('Map container not found! Make sure <div id="map"></div> exists in the DOM.');
      return;
    }

    this.map = L.map('map').setView([this.institute.location.lat, this.institute.location.lng]);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.map);
  }

  // mapOptions: L.MapOptions = {
  //   center: L.latLng(this.institute.location.lat, this.institute.location.lng),
  //   zoom: 15,
  //   layers: [
  //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  //       attribution: '&copy; OpenStreetMap contributors'
  //     })
  //   ]
  // };

  // layers: L.Layer[] = [
  //   L.marker([this.institute.location.lat, this.institute.location.lng], {
  //     icon: L.icon({
  //       iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  //       shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
  //       iconSize: [25, 41],
  //       iconAnchor: [12, 41]
  //     })
  //   }).bindPopup(`<b>${this.institute.name}</b><br>${this.institute.address}`)
  // ];

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initMap();
    });
  }
  
}
