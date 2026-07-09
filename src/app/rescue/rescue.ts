import { Component, OnInit, AfterViewInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as L from 'leaflet';

@Component({
  selector: 'app-rescue',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rescue.html',
  styleUrls: ['./rescue.css']
})
export class RescueComponent implements OnInit, AfterViewInit {
  mapReady = false;
  reportId = '';

  report = {
    title: '',
    description: '',
    animalType: 'dog',
    condition: 'injury',
    severity: 'low',
    contact: '',
    address: '',
    lat: null as number | null,
    lng: null as number | null
  };

  files: Array<{ name: string; type: string; preview?: string | ArrayBuffer | null }> = [];

  private map!: L.Map;
  private reportMarker!: L.Marker;
  private vetMarkers: L.Marker[] = [];

  vetHospitals = [
    { name: 'City Vet Care Clinic', lat: 19.0760, lng: 72.8777 },
    { name: 'Pet Life Hospital', lat: 19.0805, lng: 72.8737 },
    { name: 'Blue Cross Animal Clinic', lat: 19.0700, lng: 72.8850 }
  ];

  constructor(private zone: NgZone) {}

  ngOnInit(): void { this.generateReportId(); }

  ngAfterViewInit(): void { setTimeout(() => this.initMap(), 200); }

  private generateReportId() {
    this.reportId = 'RES-' + Math.floor(100000 + Math.random() * 900000);
  }

  private initMap() {
    const defaultCenter: [number, number] = [20.5937, 78.9629];
    this.map = L.map('report-map', { center: defaultCenter, zoom: 5, zoomControl: true });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    const pinHtml = `<div style="
      width:26px;height:26px;border-radius:50%;background:#059c97;border:3px solid white;
      box-shadow:0 2px 8px rgba(5,156,151,0.4);
    "></div>`;
    const pinIcon = L.divIcon({ html: pinHtml, className: 'report-pin', iconSize: [26, 26], iconAnchor: [13, 13] });
    this.reportMarker = L.marker(defaultCenter, { draggable: true, icon: pinIcon }).addTo(this.map);

    this.reportMarker.on('dragend', () => {
      const latlng = this.reportMarker.getLatLng();
      this.zone.run(() => {
        this.report.lat = latlng.lat;
        this.report.lng = latlng.lng;
        this.reverseGeocode(latlng.lat, latlng.lng).then(addr => { if(addr) this.report.address = addr; });
      });
    });

    this.addVetMarkers();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const lat = pos.coords.latitude, lng = pos.coords.longitude;
          this.zone.run(() => {
            this.map.setView([lat, lng], 14);
            this.reportMarker.setLatLng([lat, lng]);
            this.report.lat = lat;
            this.report.lng = lng;
            this.reverseGeocode(lat, lng).then(addr => { if(addr) this.report.address = addr; });
            this.mapReady = true;
          });
        },
        () => this.zone.run(() => this.mapReady = true),
        { timeout: 7000 }
      );
    } else { this.mapReady = true; }

    setTimeout(() => this.map.invalidateSize(), 300);
  }

  private addVetMarkers() {
    this.vetMarkers.forEach(m => this.map.removeLayer(m));
    this.vetMarkers = [];

    for (const v of this.vetHospitals) {
      const m = L.marker([v.lat, v.lng], {
        icon: L.divIcon({
          html: `<div style="
            width:30px;height:30px;border-radius:8px;background:#f7fefc;border:2px solid #059c97;
            display:flex;align-items:center;justify-content:center;font-size:14px;color:#059c97;
          ">🐶</div>`,
          className: '', iconSize: [30, 30], iconAnchor: [15, 15]
        })
      }).addTo(this.map);
      m.bindPopup(`<strong>${v.name}</strong><br>Vet hospital`);
      this.vetMarkers.push(m);
    }
  }

  private async reverseGeocode(lat: number, lon: number): Promise<string | null> {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`);
      if(!res.ok) return null;
      const data = await res.json();
      return data.display_name || null;
    } catch { return null; }
  }

  detectLocation() {
    if(!navigator.geolocation) { alert('Geolocation not supported'); return; }
    navigator.geolocation.getCurrentPosition(async pos => {
      const lat = pos.coords.latitude, lng = pos.coords.longitude;
      this.map.setView([lat, lng], 15);
      this.reportMarker.setLatLng([lat, lng]);
      this.report.lat = lat; this.report.lng = lng;
      const addr = await this.reverseGeocode(lat, lng);
      if(addr) this.report.address = addr;
    }, () => alert('Allow location access'));
  }

  onFilesSelected(event: any) {
    const inputFiles: FileList = event.target.files;
    if(!inputFiles) return;
    const selected = Array.from(inputFiles);
    if(this.files.length + selected.length > 5) { alert('Max 5 files'); return; }
    selected.forEach(f => {
      const reader = new FileReader();
      reader.onload = ev => this.zone.run(() => this.files.push({ name: f.name, type: f.type, preview: ev.target?.result ?? null }));
      reader.readAsDataURL(f);
    });
    if(event.target) event.target.value = '';
  }

  removeFile(i: number) { if(i>=0 && i<this.files.length) this.files.splice(i,1); }

  submitReport(e: Event) {
    e.preventDefault();

    if(!this.report.title.trim() || !this.report.description.trim()) { alert('Fill title & description'); return; }
    if(!this.report.lat || !this.report.lng) { alert('Pick location'); return; }

    const apiUrl = 'http://localhost:8080/api/rescue/report';

    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.report)
    })
    .then(res => res.json())
    .then(data => {
      alert(`Report submitted — ID: ${this.reportId}`);
      console.log('Saved to backend:', data);

      // 🔔 Send WhatsApp alert
      this.sendWhatsAppAlert();

      this.resetForm();
      this.generateReportId();
    })
    .catch(err => {
      console.error('Error submitting report:', err);
      alert('Failed to submit report. Try again.');
    });
  }

  private sendWhatsAppAlert() {
  const numbers = ['7028889747', '9699516048', '7709450045']; // add as many as you want
  const message = `
New rescue report!
Title: ${this.report.title}
Animal: ${this.report.animalType}
Condition: ${this.report.condition}
Severity: ${this.report.severity}
Location: ${this.report.address || 'Not set'}
Contact: ${this.report.contact || 'Not provided'}
  `;

  numbers.forEach(num => {
    const url = `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank'); // opens multiple tabs for each number
  });
}


  resetForm() {
    this.report = { title:'', description:'', animalType:'dog', condition:'injury', severity:'low', contact:'', address:'', lat:null, lng:null };
    this.files = [];
    if(this.map) { this.map.setView([20.5937,78.9629],5); this.reportMarker.setLatLng([20.5937,78.9629]); }
  }

  callNearest() { alert('Demo call nearest vet'); }
  shareReport() { alert('Demo share report'); }
  openFirstAid() { alert('Demo first aid'); }
  openExtraInfo() { alert('Here you can show detailed rescue tips or safety info!'); }
}
