# Biblioteca de fotos por sector

Cada foto está generada en Canva (enlaces abajo). Elige, descárgala (PNG/JPG, tal cual) y guárdala en `brand/photos/` con el nombre indicado. Después añade una línea al calendario:

```json
{ "id": "15-hotel", "date": "2027-01-05", "time": "12:30", "segment": "hoteles", "scene": "a" }
```

`node brand/build.mjs` rellena título, subtítulo y leyenda con la idea sugerida (`idea`: 0, 1, 2 para cambiarla) y genera el PNG 1080×1350. Cualquier campo escrito en la entrada (`title`, `sub`, `caption`, `cta`, `date`…) prevalece.

## Abogados y gestorías de extranjería / inmigración
_Despachos con muchos expedientes, documentos y plazos; clientes que llegan de otros países._ Dolores: Montañas de papeles y documentos pendientes; Plazos que no pueden fallar; Clientes con dudas en varios idiomas.

| Escena | Descripción | Canva | Archivo a guardar |
|---|---|---|---|
| `inmigracion` · a | Abogada recibe a una pareja con sus documentos, carpetas apiladas | [abrir](https://www.canva.com/M/MAHca6IyGJI) | `brand/photos/inmigracion-a.jpg` |
| `inmigracion` · b | Gestor da la mano a una familia extranjera, carpetas y pasaporte sobre la mesa | [abrir](https://www.canva.com/M/MAHca7yPhPc) | `brand/photos/inmigracion-b.jpg` |
| `inmigracion` · c | Primer plano de manos entregando una carpeta y un pasaporte, pilas de expedientes | [abrir](https://www.canva.com/M/MAHca6ypKkI) | `brand/photos/inmigracion-c.jpg` |
| `inmigracion` · d | Asesora recibe en la puerta a una viajera recién llegada con maleta | [abrir](https://www.canva.com/M/MAHca3ik7EY) | `brand/photos/inmigracion-d.jpg` |

**Ideas de texto:**
0. **Menos papeleo, más expedientes resueltos** — Automatizamos la recogida de documentos y el seguimiento de cada caso.
1. **Ningún plazo se te escapa** — Avisos automáticos de documentos pendientes y fechas clave.
2. **Atiende a cada cliente en su idioma** — Respuestas inmediatas, en español, français o English.

## Centros de formación y escuelas de idiomas
_Academias y escuelas con matrículas, horarios, avisos y seguimiento de alumnos._ Dolores: Preguntas repetidas de futuros alumnos; Gestión administrativa que resta tiempo a enseñar; Seguimiento de matrículas y renovaciones.

| Escena | Descripción | Canva | Archivo a guardar |
|---|---|---|---|
| `formacion` · a | Profesor en la pizarra con alumnos de espaldas en primer plano | [abrir](https://www.canva.com/M/MAHcayGyVK4) | `brand/photos/formacion-a.jpg` |
| `formacion` · b | Grupo internacional de alumnos adultos riendo en una escuela de idiomas | [abrir](https://www.canva.com/M/MAHcayzw0yE) | `brand/photos/formacion-b.jpg` |
| `formacion` · c | Formadora ayuda a un alumno con el portátil | [abrir](https://www.canva.com/M/MAHcazUQFao) | `brand/photos/formacion-c.jpg` |
| `formacion` · d | Recepción de una academia: administrativa matricula a un nuevo alumno | [abrir](https://www.canva.com/M/MAHca81cd2E) | `brand/photos/formacion-d.jpg` |

**Ideas de texto:**
0. **Matrículas sin esperas** — Un asistente de IA responde dudas e inscribe alumnos 24/7.
1. **Más tiempo para enseñar** — Automatiza avisos, recordatorios y tareas administrativas.
2. **Cada alumno, bien acompañado** — Seguimiento automático desde la matrícula hasta la renovación.

## Hoteles y alojamientos
_Hoteles, hostales y apartamentos turísticos con recepción, reservas, equipo y huéspedes de muchos países._ Dolores: Consultas y reservas fuera de horario; Equipo saturado en recepción; Huéspedes que escriben en varios idiomas.

| Escena | Descripción | Canva | Archivo a guardar |
|---|---|---|---|
| `hoteles` · a | Directora recibe a una pareja con maletas en la recepción de un hotel mediterráneo | [abrir](https://www.canva.com/M/MAHca0MSrlc) | `brand/photos/hoteles-a.jpg` |
| `hoteles` · b | Director con tablet coordina al equipo de sala en la terraza | [abrir](https://www.canva.com/M/MAHcaxlqLjE) | `brand/photos/hoteles-b.jpg` |
| `hoteles` · c | Recepcionista atiende a un huésped en un lobby luminoso | [abrir](https://www.canva.com/M/MAHca2ST-LI) | `brand/photos/hoteles-c.jpg` |
| `hoteles` · d | Director con tablet junto al chef y un camarero en el desayuno | [abrir](https://www.canva.com/M/MAHcayyKrDg) | `brand/photos/hoteles-d.jpg` |

**Ideas de texto:**
0. **Reservas y consultas, 24/7** — Tu hotel responde a cualquier hora, en el idioma del huésped.
1. **Tu equipo, centrado en el huésped** — Menos tareas repetitivas en recepción, más atención de verdad.
2. **Coordina tu equipo sin llamadas** — Avisos y tareas organizados automáticamente por turno.

## Inmobiliarias, reformas y seguros
_Agencias inmobiliarias, empresas de reformas y corredurías de seguros con muchos datos de clientes y propiedades._ Dolores: Información que se pierde entre llamadas, correos y notas; Leads de compra/alquiler sin seguimiento; Renovaciones y pólizas que se olvidan.

| Escena | Descripción | Canva | Archivo a guardar |
|---|---|---|---|
| `inmobiliaria` · a | Agente muestra un piso en reforma a una pareja y anota los detalles en una tablet | [abrir](https://www.canva.com/M/MAHca7-R7xA) | `brand/photos/inmobiliaria-a.jpg` |
| `inmobiliaria` · b | Asesor de seguros revisa pólizas y firma con una pareja | [abrir](https://www.canva.com/M/MAHca5s96Ss) | `brand/photos/inmobiliaria-b.jpg` |
| `inmobiliaria` · c | Agente entrega las llaves a una pareja feliz frente al edificio | [abrir](https://www.canva.com/M/MAHca2GneZg) | `brand/photos/inmobiliaria-c.jpg` |
| `inmobiliaria` · d | Jefe de obra con casco documenta la reforma con una tablet | [abrir](https://www.canva.com/M/MAHcayqqiDM) | `brand/photos/inmobiliaria-d.jpg` |

**Ideas de texto:**
0. **Ninguna información se pierde** — Datos de clientes, visitas y reformas, centralizados automáticamente.
1. **Cada lead, con seguimiento** — Compra, alquiler o reforma: respuesta rápida y recordatorios automáticos.
2. **Pólizas y renovaciones sin olvidos** — Avisos automáticos antes de cada vencimiento.

