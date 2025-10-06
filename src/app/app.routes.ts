import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { First } from './pages/first/first';
import { DashboardAdmin } from './pages/dashboard-admin/dashboard-admin';
import { DashboardUser } from './pages/dashboard-user/dashboard-user';
import { Profile } from './pages/profile/profile';
export const routes: Routes = [
    {path: '', component: First},
    {path: 'login', component: Login},
    {path: 'register',component: Register},
    {path: 'dashboarduser',component: DashboardUser},
    {path: 'dashboardadmin', component: DashboardAdmin},
    {path: 'profile', component: Profile}
];
