import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-user',
  imports: [],
  templateUrl: './dashboard-user.html',
  styleUrl: './dashboard-user.scss'
})
export class DashboardUser {
  constructor(private router: Router){}
   logout() {
    sessionStorage.removeItem('user'); // ลบข้อมูล session
    this.router.navigate(['/login']); // กลับไปหน้า login
  }
  goToProfile() {
    this.router.navigate(['/profile']);
  }
}
