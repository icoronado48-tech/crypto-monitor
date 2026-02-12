import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { StatisticsData, WorkerMessage, WorkerResponse } from '../models/crypto.model';

/**
 * ============================================================================
 * SERVICIO DE GESTIÓN DE WEB WORKER
 * ----------------------------------------------------------------------------
 *  Fachada (Facade) + Comunicación asíncrona basada en mensajes
 *  Actúa como una capa de abstracción entre los componentes Angular y el
 *  Web Worker dedicado.
 *  Centraliza la creación, comunicación y limpieza del worker.
 *  Expone un Observable (RxJS) para consumir los resultados del worker de
 *  forma reactiva, sin acoplar los componentes a la API de workers.
 * ============================================================================
 */
@Injectable({
  providedIn: 'root'
})
export class WorkerManagerService {
  private worker: Worker | undefined;
  private statisticsSubject = new Subject<StatisticsData>();

  constructor() {
    this.initializeWorker();
  }

  /**
   * Inicializa el Web Worker
   */
  private initializeWorker(): void {
    if (typeof Worker !== 'undefined') {
      this.worker = new Worker(new URL('../workers/statistics.worker', import.meta.url), {
        type: 'module'
      });

      this.worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => {
        if (data.type === 'STATISTICS_RESULT') {
          this.statisticsSubject.next(data.payload);
        }
      };

      this.worker.onerror = (error) => {
        console.error('Worker error:', error);
      };
    } else {
      console.warn('Web Workers are not supported in this environment');
    }
  }

  /**
   * Envía datos al worker para calcular estadísticas
   */
  calculateStatistics(symbol: string, prices: number[], period: number = 20): void {
    if (!this.worker) {
      console.warn('Worker not available');
      return;
    }

    const message: WorkerMessage = {
      type: 'CALCULATE_STATISTICS',
      payload: {
        symbol,
        prices,
        period
      }
    };

    this.worker.postMessage(message);
  }

  /**
   * Observable que emite resultados del worker
   */
  getStatistics$(): Observable<StatisticsData> {
    return this.statisticsSubject.asObservable();
  }

  /**
   * Limpia recursos del worker
   */
  ngOnDestroy(): void {
    if (this.worker) {
      this.worker.terminate();
    }
    this.statisticsSubject.complete();
  }
}