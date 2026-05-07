import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  // CAMBIO: Usamos 'template' en lugar de 'templateUrl'
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 class="text-xl font-bold text-slate-800">Umbrales de Alarma</h3>
          <button (click)="close.emit()" class="text-slate-400 hover:text-slate-600">
            <span class="text-2xl">&times;</span>
          </button>
        </div>

        <div class="p-6 grid grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-500 uppercase">Temp. Máx (°C)</label>
            <input type="number" [(ngModel)]="limites.tempMax" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-500 uppercase">Temp. Mín (°C)</label>
            <input type="number" [(ngModel)]="limites.tempMin" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-500 uppercase">pH Máximo</label>
            <input type="number" [(ngModel)]="limites.phMax" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-500 uppercase">pH Mínimo</label>
            <input type="number" [(ngModel)]="limites.phMin" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
          </div>
          <div class="space-y-2 col-span-2">
            <label class="text-xs font-bold text-slate-500 uppercase">Turbidez Máxima (NTU)</label>
            <input type="number" [(ngModel)]="limites.turbMax" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
          </div>
        </div>

        <div class="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
          <button (click)="close.emit()" class="flex-1 py-3 text-slate-600 font-semibold hover:bg-slate-200 rounded-xl transition-colors">Cancelar</button>
          <button (click)="guardar()" class="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">Guardar Cambios</button>
        </div>
      </div>
    </div>
  `,
  // CAMBIO: Eliminamos styleUrls ya que usamos clases de Tailwind
  styles: []
})
export class SettingsModalComponent {
  @Input() limites: any;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  guardar() {
    this.save.emit(this.limites);
  }
}