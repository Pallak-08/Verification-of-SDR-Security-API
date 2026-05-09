import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';   // ✅ IMPORTANT
import { Router } from '@angular/router';

@Component({
  selector: 'app-verification',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.css']
})
export class VerificationComponent {

  deviceId: string = '';
  apiKey: string = '';
  result: any = null;

  constructor(
    private http: HttpClient,   // ✅ ADD THIS
    private router: Router
  ) {}

  verify() {

    // 🔥 CALL BACKEND (NO HARDCODING)
    this.http.post<any>('http://localhost:8080/verify', {
      deviceId: this.deviceId,
      apiKey: this.apiKey
    }).subscribe({

      next: (res) => {
        this.result = res;
      },

      error: (err) => {
        console.error('Verification error:', err);

        this.result = {
          deviceId: this.deviceId,
          organization: 'Error',
          time: new Date().toLocaleString(),
          status: 'REJECTED'
        };
      }

    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
}