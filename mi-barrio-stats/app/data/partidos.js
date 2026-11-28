// Datos locales: se usan como respaldo mientras carga la API (o si falla).
// Deben coincidir con data/partidos.json de la API.
// Fuente: INDEC · Censo Nacional de Población, Hogares y Viviendas 2022.

export const PARTIDOS_FALLBACK = [
  { "partido": "Tigre", "poblacion": 446949, "superficie": 393.9, "viviendas": 158895, "mujeres": 230097, "varones": 216852, "pob2010": 376381 },
  { "partido": "San Fernando", "poblacion": 171616, "superficie": 992.8, "viviendas": 63949, "mujeres": 89827, "varones": 81789, "pob2010": 163240 },
  { "partido": "San Isidro", "poblacion": 297282, "superficie": 52.4, "viviendas": 121287, "mujeres": 157670, "varones": 139612, "pob2010": 292878 },
  { "partido": "Pilar", "poblacion": 394754, "superficie": 384.7, "viviendas": 137095, "mujeres": 201410, "varones": 193344, "pob2010": 299077 },
  { "partido": "Escobar", "poblacion": 256268, "superficie": 301.0, "viviendas": 90334, "mujeres": 130473, "varones": 125795, "pob2010": 213619 },
  { "partido": "Vicente López", "poblacion": 282280, "superficie": 34.5, "viviendas": 125737, "mujeres": 150652, "varones": 131628, "pob2010": 269420 },
  { "partido": "Malvinas Argentinas", "poblacion": 350674, "superficie": 62.9, "viviendas": 108522, "mujeres": 180153, "varones": 170521, "pob2010": 322375 },
  { "partido": "San Miguel", "poblacion": 328835, "superficie": 82.8, "viviendas": 113702, "mujeres": 169874, "varones": 158961, "pob2010": 276190 },
  { "partido": "José C. Paz", "poblacion": 326992, "superficie": 50.2, "viviendas": 99841, "mujeres": 167551, "varones": 159441, "pob2010": 265981 }
];

// Fuente: INDEC. Cuadernos del SIEL, Serie 2, Nº 2 (2009), Cuadro 2.
// Nota: para Malvinas Argentinas, San Miguel y José C. Paz —creados en 1994,
// separados de General Sarmiento— el valor de 1991 es una reconstrucción
// retroactiva sobre los límites de 2001, no una medición real de ese año.
export const POBLACION_1991_2001 = {
  "Tigre": { "1991": 257922, "2001": 301223 },
  "San Fernando": { "1991": 144763, "2001": 151131 },
  "San Isidro": { "1991": 299023, "2001": 291505 },
  "Pilar": { "1991": 144670, "2001": 232463 },
  "Escobar": { "1991": 128421, "2001": 178155 },
  "Vicente López": { "1991": 289505, "2001": 274082 },
  "Malvinas Argentinas": { "1991": 239113, "2001": 290691 },
  "San Miguel": { "1991": 212692, "2001": 253086 },
  "José C. Paz": { "1991": 186681, "2001": 230208 },
};

export const TIGRE_VIVIENDAS = [
  { tipo: "Casa",         valor: 83.3, color: "#2F6F62" },
  { tipo: "Departamento", valor: 12.7, color: "#C17A2E" },
  { tipo: "Casilla",      valor: 1.9,  color: "#4D6A86" },
  { tipo: "Otro",         valor: 1.8,  color: "#8FA68F" },
];

// Crecimiento nacional 2010–2022: 46.044.703 / 40.117.096 − 1 ≈ +14,8 %
// TODO: verificar contra la publicación oficial de INDEC.
export const CRECIMIENTO_NACIONAL = 14.8;