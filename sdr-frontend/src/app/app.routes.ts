import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { VerificationComponent } from './pages/verification/verification.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },   // 🔥 REAL HOMEPAGE
  { path: 'verify', component: VerificationComponent },

  { path: 'admin-login', component: AdminLoginComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent }
];