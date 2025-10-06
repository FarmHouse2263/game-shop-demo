import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-admin',
  imports: [],
  templateUrl: './dashboard-admin.html',
  styleUrl: './dashboard-admin.scss'
})
export class DashboardAdmin {
  constructor(private router: Router){}
   logout() {
    sessionStorage.removeItem('user'); // ลบข้อมูล session
    this.router.navigate(['/login']); // กลับไปหน้า login
  }
}
