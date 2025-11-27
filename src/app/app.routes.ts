import { Routes } from '@angular/router';
import { SigninComponent } from './signin/signin';
import { SignupComponent } from './signup/signup';

export const routes: Routes = [
  { path: '', redirectTo: 'signin', pathMatch: 'full' },
  { path: 'signin', component: SigninComponent },
  { path: 'signup', component: SignupComponent }
];
