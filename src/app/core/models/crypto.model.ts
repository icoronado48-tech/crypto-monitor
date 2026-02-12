// ============================================================================
// ARCHIVO: crypto.model.ts
// PROPÓSITO: Define las estructuras de datos (plantillas) para criptomonedas
// ============================================================================

// ----------------------------------------------------------------------------
// INTERFAZ 1: CryptoAsset
// Define cómo debe verse un activo de criptomoneda con toda su información
// ----------------------------------------------------------------------------
export interface CryptoAsset {
  id: string;              // Identificador único (ej: "bitcoin", "ethereum")
  symbol: string;          // Código corto (ej: "BTC", "ETH")
  name: string;            // Nombre completo (ej: "Bitcoin", "Ethereum")
  price: number;           // Precio actual en dólares (ej: 43500.00)
  previousPrice: number;   // Precio anterior para calcular cambios
  changePercent: number;   // Cambio en porcentaje (ej: 2.5 = subió 2.5%)
  changeAbsolute: number;  // Cambio en dólares (ej: 50.00 = subió $50)
  volume24h: number;       // Dinero movido en 24 horas
  marketCap: number;       // Valor total de todas las monedas existentes
  timestamp: number;       // Momento exacto de esta información (milisegundos)
}

// ----------------------------------------------------------------------------
// INTERFAZ 2: PriceData
// Igual que CryptoAsset - se usa cuando hablamos específicamente de "precios"
// ----------------------------------------------------------------------------
export interface PriceData {
  id: string;              // Identificador único
  symbol: string;          // Código corto
  name: string;            // Nombre completo
  price: number;           // Precio actual en dólares
  previousPrice: number;   // Precio anterior
  changePercent: number;   // Cambio en porcentaje (%)
  changeAbsolute: number;  // Cambio en dólares ($)
  volume24h: number;       // Volumen en 24 horas
  marketCap: number;       // Capitalización de mercado
  timestamp: number;       // Timestamp del momento actual
}

// ----------------------------------------------------------------------------
// INTERFAZ 3: StatisticsData
// Datos de estadísticas calculadas por el Web Worker (ayudante que hace cálculos)
// ----------------------------------------------------------------------------
export interface StatisticsData {
  symbol: string;           // Criptomoneda
  movingAverage: number;    // Promedio móvil - precio promedio de últimos X datos
  volatility: number;       // Volatilidad 
  priceHistory: number[];   // Historial de precios 
}

// ----------------------------------------------------------------------------
// INTERFAZ 4: WorkerMessage
// Mensajes que enviamos al Web Worker para pedirle que calcule cosas
// ----------------------------------------------------------------------------
export interface WorkerMessage {
  type: 'CALCULATE_STATISTICS' | 'STATISTICS_RESULT';  // Tipo de mensaje
  payload?: {               // Datos del mensaje 
    symbol: string;         // Cripto a analizar
    prices: number[];       // Lista de precios para analizar
    period?: number;        // Cantidad de datos a usar (opcional, por defecto 20)
  };
}

// ----------------------------------------------------------------------------
// INTERFAZ 5: WorkerResponse
// Respuesta que el Web Worker nos devuelve después de calcular
// ----------------------------------------------------------------------------
export interface WorkerResponse {
  type: 'STATISTICS_RESULT';  // Siempre es este tipo (resultado de estadísticas)
  payload: StatisticsData;    // Los datos calculados (objeto StatisticsData)
}

// ----------------------------------------------------------------------------
// CONFIGURACIÓN: CRYPTO_ASSETS_CONFIG
// Lista de las 5 criptomonedas con su información básica (fija)
// "Omit<>" significa: igual que CryptoAsset pero SIN los campos que se calculan
// ----------------------------------------------------------------------------
export const CRYPTO_ASSETS_CONFIG: Omit<CryptoAsset, 'price' | 'previousPrice' | 'changePercent' | 'changeAbsolute' | 'timestamp'>[] = [
  {
    id: 'bitcoin',                    
    symbol: 'BTC',                    
    name: 'Bitcoin',                   
    volume24h: 28500000000,           
    marketCap: 850000000000          
  },
  {
    id: 'ethereum',                  
    symbol: 'ETH',                    
    name: 'Ethereum',                  
    volume24h: 15200000000,           
    marketCap: 380000000000           
  },
  {
    id: 'solana',                      
    symbol: 'SOL',                     
    name: 'Solana',                    
    volume24h: 2800000000,            
    marketCap: 75000000000            
  },
  {
    id: 'cardano',                     
    symbol: 'ADA',                     
    name: 'Cardano',                   
    volume24h: 980000000,             
    marketCap: 35000000000            
  },
  {
    id: 'binancecoin',                 
    symbol: 'BNB',                     
    name: 'Binance Coin',              
    volume24h: 1850000000,           
    marketCap: 92000000000            
  }
];

// ----------------------------------------------------------------------------
// PRECIOS INICIALES: INITIAL_PRICES
// Precios de partida cuando la aplicación arranca
// Record<string, number> = Diccionario donde la clave es string y el valor es number
// ----------------------------------------------------------------------------
export const INITIAL_PRICES: Record<string, number> = {
  'BTC': 43500.00,     
  'ETH': 2280.00,      
  'SOL': 105.50,       
  'ADA': 0.58,         
  'BNB': 315.75        
};

// ============================================================================
// Atencion: Este archivo no hace nada por sí solo, solo define las "plantillas" de datos
// ============================================================================
