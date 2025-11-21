import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consistencia-estandares.component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: `./consistencia-estandares.component.html`,
 
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsistenciaEstandaresComponent {

 }
