import { Routes } from '@angular/router';

export const heuristicaRoutes: Routes = [
    // Rutas con nombres descriptivos (recomendado)
    {
        path: 'visibilidad-estado-sistema',
        loadComponent: () => import('./estado-sistema.component/estado-sistema.component').then(m => m.EstadoSistemaComponent)
    },
    {
        path: 'correspondencia-mundo-real',
        loadComponent: () => import('./mundo-real.component/mundo-real.component').then(m => m.MundoRealComponent) // Temporal, cambiar por H2Page cuando esté listo
    },
    {
        path: 'control-libertad-usuario',
        loadComponent: () =>
        import('./control-libertad.component/control-libertad.component')
            .then(m => m.ControlLibertadComponent) // Temporal, cambiar por H3Page cuando esté listo
    },
    
    {
    path: 'consistencia-estandares',
    loadComponent: () =>
      import('./consistencia-estandares.component/consistencia-estandares.component')
        .then(m => m.ConsistenciaEstandaresComponent)
  },
   
    {
        path: 'prevencion-errores',
        loadComponent: () => import('./prevencion-errores.component/prevencion-errores.component').then(m => m.PrevencionErroresComponent) // Temporal, cambiar por H7Page cuando esté listo
    },
  
    {
        path: 'reconocimiento-recordar',
        loadComponent: () => import('./reconocimiento-recordar.component/reconocimiento-recordar.component').then(m => m.ReconocimientoRecordarComponent) // Temporal, cambiar por H9Page cuando esté listo
    },
    // {
    //     path: 'ayuda-documentacion',
    //     loadComponent: () => import('./h1-page/h1-page').then(m => m.H1Page) // Temporal, cambiar por H10Page cuando esté listo
    // },

    // También mantenemos las rutas con números para compatibilidad
    {
        path: '1',
        redirectTo: 'visibilidad-estado-sistema'
    },
    {
        path: '2',
        redirectTo: 'correspondencia-mundo-real'
    },
    {
        path: '3',
        redirectTo: 'control-libertad-usuario'
    },
    {
        path: '4',
        redirectTo: 'consistencia-estandares'
    },
    {
        path: '5',
        redirectTo: 'prevencion-errores'
    },
    {
        path: '6',
        redirectTo: 'reconocimiento-recordar'
    },
    {
        path: '7',
        redirectTo: 'flexibilidad-eficiencia'
    },
    {
        path: '8',
        redirectTo: 'diseno-estetico-minimalista'
    },
    {
        path: '9',
        redirectTo: 'ayuda-reconocer-errores'
    },
    {
        path: '10',
        redirectTo: 'ayuda-documentacion'
    },

    // Ruta por defecto
    {
        path: '',
        redirectTo: 'visibilidad-estado-sistema',
        pathMatch: 'full'
    },

    // Ruta wildcard para rutas no encontradas
    {
        path: '**',
        redirectTo: 'visibilidad-estado-sistema'
    }
];