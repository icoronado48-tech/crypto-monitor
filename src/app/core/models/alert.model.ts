/** Define qué datos son obligatorios para que el sistema no se equivoque. 
 */
export interface PriceAlert {
  id: string; /** Identificador */
  symbol: string; /** Simbolo de la Criptomoneda */
  threshold: number; /** Precio Limite que el usuario marca como importante */
  type: 'above' | 'below'; /** Indica que la alerta debe activarse cuando el precio este por arriba o por debajo */
  isActive: boolean; /** Activa o desactiva la alerta */
  triggeredAt?: number; /** registra hora y fecha del ultima alerta*/
}

export interface AlertConfig {
  symbol: string;
  threshold: number;
  type: 'above' | 'below';
}

export enum AlertStatus {
  NORMAL = 'normal',
  WARNING = 'warning',
  SUCCESS = 'success',
  DANGER = 'danger'
}