import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { InterfazPages } from './features/interfaz-pages/interfaz-pages';

export const routes: Routes = [
{
    path: "",
    component: InterfazPages,
  },
  {
    path: "heuristica",
    loadChildren: () =>
      import('./features/heuristica/heuristica.routes')
        .then(m => m.heuristicaRoutes)
  }
];
