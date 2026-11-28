# Mi Barrio Stats — Frontend

Dashboard interactivo que visualiza datos sociodemográficos del Partido de Tigre y el GBA Norte, a partir del Censo Nacional de Población, Hogares y Viviendas 2022 (INDEC).

- **Demo en vivo:** [mi-barrio-stats.vercel.app](https://mi-barrio-stats-neon.vercel.app/)
- **API (backend):** [mi-barrio-stats-api](https://github.com/Sanchez-Mariano/mi-barrio-stats-api)

> **Nota:** la API corre en el plan gratuito de Render y puede tardar entre 30 y 50 segundos en responder si estuvo inactiva. Mientras tanto el dashboard muestra datos locales de respaldo y un aviso en pantalla.

---

## Tecnologías

- [Next.js](https://nextjs.org/) 16 (App Router) y [React](https://react.dev/) 19
- [Recharts](https://recharts.org/): gráficos interactivos
- [Tailwind CSS](https://tailwindcss.com/) 4 (base) y estilos en línea en el componente principal
- TypeScript en la estructura de la app, JavaScript en el componente del dashboard
- Desplegado en [Vercel](https://vercel.com/)

## Funcionalidades

- **Población:** indicadores de Tigre (habitantes, crecimiento 2010–2022 frente a la media provincial, densidad, viviendas), evolución histórica 1991–2022 y distribución por género.
- **Comparativa:** Tigre frente a los otros 8 partidos del GBA Norte en población, densidad y crecimiento.
- **Viviendas:** tipo de vivienda en Tigre, viviendas por partido y tabla con los datos por partido.
- **Datos desde una API REST propia**, con validación de la respuesta antes de usarla.
- **Datos de respaldo:** si la API falla, tarda o devuelve un formato inesperado, se usan datos locales y se avisa al usuario.
- **Responsive** (celular y escritorio) y con atributos de accesibilidad (roles de pestañas, texto alternativo en gráficos).

## Instalación local

Requiere Node.js 20 o superior.

```bash
git clone https://github.com/Sanchez-Mariano/Mi-Barrio-Stats.git
cd Mi-Barrio-Stats/mi-barrio-stats
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

## Variables de entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `NEXT_PUBLIC_API_URL` | URL base de la API | `https://mi-barrio-stats-api.onrender.com` |

Por defecto el frontend consume la API en producción, así que no necesitás configurar nada para empezar.

Para usar la API local (`uvicorn main:app --reload`), creá un archivo `.env.local` en `mi-barrio-stats/`:

```bash
cp env.example .env.local
```

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Reiniciá `npm run dev` después de cambiar variables de entorno.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build de producción |
| `npm run lint` | Revisa el código con ESLint |

## Estructura del proyecto

```
mi-barrio-stats/
├── app/
│   ├── components/
│   │   └── MiBarrioStats.jsx   # Dashboard: pestañas, gráficos y tabla
│   ├── data/
│   │   └── partidos.js         # Datos de respaldo y series históricas
│   ├── api-client.js           # Funciones para consumir la API REST
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── env.example                 # Plantilla de variables de entorno
└── package.json
```

## Cómo funciona la carga de datos

1. Al abrir la página se muestran los datos locales de `app/data/partidos.js`.
2. En paralelo se consulta `GET /partidos` a la API.
3. Si la respuesta es una lista no vacía y cada partido tiene los campos numéricos esperados, se reemplazan los datos locales por los de la API.
4. Si hay un error o el formato no es válido, se mantienen los datos locales y se muestra un aviso.

> Los datos de `app/data/partidos.js` deben coincidir con `data/partidos.json` de la API.

## Notas sobre los datos

- La serie 1991–2001 proviene de INDEC (Cuadernos del SIEL, Serie 2, N.º 2, 2009). Para Malvinas Argentinas, San Miguel y José C. Paz, creados en 1994, el valor de 1991 es una reconstrucción retroactiva sobre los límites de 2001, no una medición de ese año.
- La densidad se calcula como población ÷ superficie del partido. En partidos con zona de islas, como Tigre y San Fernando, la superficie incluye el Delta, por lo que la densidad promedio subestima la de las zonas urbanizadas.
- La media de crecimiento provincial (12,2 %) surge de la población de la provincia de Buenos Aires en 2010 (15.625.084) y 2022 (17.523.996).

## Fuente de datos

INDEC, Censo Nacional de Población, Hogares y Viviendas 2022. Resultados definitivos por partido para la provincia de Buenos Aires.

---

Desarrollado por **Mariano Benjamín Sánchez**
