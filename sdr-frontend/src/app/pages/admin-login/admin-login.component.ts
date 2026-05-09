import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {

  username = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    this.http.post<any>('http://localhost:8080/admin/login', {
      username: this.username,
      password: this.password
    }).subscribe(res => {
      if (res.status === 'SUCCESS') {
        localStorage.setItem('admin', 'true');
        this.router.navigate(['/admin-dashboard']);
      } else {
        alert('Invalid credentials');
      }
    });
  }

  // 🔥 ADD THIS
  goHome() {
    this.router.navigate(['/']);
  }
}