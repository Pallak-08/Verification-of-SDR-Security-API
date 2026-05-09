import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {

  deviceId = '';
  apiKey = '';
  organization = '';

  devices: any[] = [];

  viewMode: 'dashboard' | 'list' = 'dashboard'; // 🔥 controls highlight + view

  constructor(private http: HttpClient, private router: Router) {
    this.loadDevices();
  }

  addDevice() {
    const data = {
      deviceId: this.deviceId,
      apiKey: this.apiKey,
      organization: this.organization
    };

    this.http.post('http://localhost:8080/admin/add-device', data)
      .subscribe(() => {
        this.deviceId = '';
        this.apiKey = '';
        this.organization = '';
        this.loadDevices();
      });
  }

  loadDevices() {
    this.http.get<any>('http://localhost:8080/admin/devices')
      .subscribe(res => {

        this.devices = Object.keys(res).map(key => ({
          deviceId: key,
          apiKey: res[key],
          time: new Date().toLocaleString()
        }));

      });
  }

  showDashboard() {
    this.viewMode = 'dashboard';
  }

  showDeviceList() {
    this.viewMode = 'list';
  }

  logout() {
    localStorage.removeItem('admin');
    this.router.navigate(['/']);
  }
}