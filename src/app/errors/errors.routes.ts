import {Routes} from '@angular/router';

export const errorsRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./errors').then((c) => c.Errors),
        children: [
            {
                path: '404',
                loadComponent: () => import('./errors').then((c) => c.Errors)
            }, {
                path: '403',
                loadComponent: () => import('./errors').then((c) => c.Errors)
            }, {
                path: '500',
                loadComponent: () => import('./errors').then((c) => c.Errors)
            },
            {path: '', redirectTo: '404', pathMatch: 'full'},
            {path: '**', redirectTo: '404', pathMatch: 'full'}
        ]
    }
];
