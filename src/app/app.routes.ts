import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { First } from './pages/first/first';
export const routes: Routes = [
    {path: '', component: First},
    {path: 'login', component: Login},
    {path: 'register',component: Register},
];
