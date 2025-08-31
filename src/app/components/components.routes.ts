import {Routes} from '@angular/router';

export const componentsRoutes: Routes = [
    {
        path: 'buttons',
        loadComponent: () => import("./buttons/buttons").then((c) => c.Buttons),
    }
];
