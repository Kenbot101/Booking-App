import { Routes } from '@angular/router';
import { Booking } from './booking/booking';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'booking',
        pathMatch:'full'
    },
    {
        path:'booking',
        component:Booking,
        title:'Booking'
    }
];
