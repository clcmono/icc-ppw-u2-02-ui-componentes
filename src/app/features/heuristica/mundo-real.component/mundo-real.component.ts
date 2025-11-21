import { ChangeDetectionStrategy, Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
 selector: 'app-mundo-real-malo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mundo-real.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MundoRealComponent { 
   lastOperation = signal('');
  
  executeOperation(op: string) {
    this.lastOperation.set(`Ejecutado: ${op}`);
  }
} 
