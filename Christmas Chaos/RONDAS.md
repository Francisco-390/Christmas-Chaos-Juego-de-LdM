# Christmas Chaos 7.0 · Registro de entrega

La ronda 1 fue el diagnóstico y la 2 aportó el marcador compacto. El punto de partida de esta entrega es Christmas-Chaos-5.0-Ronda-2.zip. Las rondas restantes se integraron seguidas. Las pruebas corresponden al conjunto final. Los mensajes de commit son propuestas.

## Guía de revisión

| Ronda | Cambio | Cómo probarlo | Commit sugerido |
|---|---|---|---|
| 3 | Motor de arenas, transporte, gravedad y contacto móvil | Activa Ver colisiones. Salta desde debajo de un apoyo, espera encima y baja por el borde. Mantén U al cambiar el rival de lado. | `feat: incorpora plataformas y cuerpos móviles` |
| 4 | Escarcha rueda, se divide y provoca una ventisca | Ensaya Alud en II y Tres patinadores en III. Compara los huecos con el suelo inicial. | `feat: convierte el lago de Escarcha en una pista de hielo` |
| 5 | Abeto camina, mueve ramas y tiende una comba | Salta dos veces en Comba de luces. Espera encima de una rama frágil y cambia de apoyo. | `feat: anima las raíces y ramas de Abeto` |
| 6 | Cinta reversible, paquetes, engranajes y tren | Deja de caminar en I y II. En Último expreso busca altura antes del tren. | `feat: mueve la cadena de montaje de Cascabel` |
| 7 | Resorte salta, oculta la caja buena y lanza regalos | Localiza el corazón del trile. Dispara al paquete en Correo de vuelta. | `feat: introduce el trile y los paquetes retornables` |
| 8 | Islas, succión, oscuridad y forma gigante | Resiste El saco. Compara Sin luna con movimiento reducido y comprueba el apoyo extra en III. | `feat: fragmenta el suelo del castillo de Krampus` |
| 9 | Torre del reloj, agujas inclinadas y ecos | Tras obtener las cinco máscaras, selecciona el reloj. Sube a las agujas y salta el segundero. | `feat: integra la torre de Don Tic Tac` |
| 10 | Entradas, transformaciones, destellos y pausa breve | Compara los impactos con y sin brillo dorado. Revisa las poses en atlas.html. | `style: sincroniza los gestos y la respuesta a los impactos` |
| 11 | Seis motivos, variación por fase y señales de ataque | Baja la música y escucha aviso, acción y cierre. Sube la música y compara las tres fases. | `feat: orquesta los duelos con Web Audio` |
| 12 | Grabaciones de esquiva, niveles y pruebas | En el Salón elige Ver una esquiva. Al terminar prueba los controles. Cambia de Pesadilla a Fácil y verifica que se desactiva Medianoche. | `test: reproduce 472 esquivas y 18 duelos` |
| 13 | Carga local, hojas WebP, visor y documentación | Abre index.html sin red. Revisa la pausa, el mapa, el tutorial y el modo trineo. | `docs: publica la guía de arenas y la verificación de la edición 7` |

## Resultado del simulador

El registro de consola se incluye en `pruebas/resultado.txt`. Los números de jefe van de 0 a 5 según el orden anterior. Cada línea de duelo incluye dificultad, jefe, intentos, segundos simulados del intento ganador, golpes recibidos y fases visitadas.

- 432 combinaciones de seis rivales, ocho ataques, tres fases y tres dificultades, más 40 de Medianoche. En cada caso se comprobó una ruta sin recibir daño desde la salida de entrenamiento. Las rutas usan dirección, salto, espera y agachado. Algunas se resuelven quedándose quieto. Se verificó la vuelta al control manual.
- 18 victorias con entradas de jugador simuladas, equipo desbloqueado y reintentos. En Pesadilla el agente tardó 12 intentos ante Resorte, 17 ante Krampus y 63 ante el reloj. Esto indica qué enfrentamientos conviene revisar con personas. Las victorias pueden incluir daño.
- Se probaron también el tutorial, el desbloqueo de Canela, el recorrido de plataformas, el vuelo en las tres dificultades, la pausa, el dash vulnerable, el relevo de Cinco seguidos con finales forzados, la tienda, el segundo jugador, el marcador y la programación de notas con un sustituto de Web Audio.
- Se revisaron escenas locales de los seis jefes con Qt WebEngine, el reloj secreto, la galería y un ejemplo de Medianoche. La precarga incluye 142 imágenes. La simulación utiliza pasos de 1/120 s y el navegador ajusta los subpasos al tiempo de cada cuadro.

## Qué queda por comprobar o ampliar

Las rutas aisladas parten de una posición concreta. Falta cubrir todas las transiciones entre ataques y las posiciones posibles al aterrizar. No se midieron 60 FPS sostenidos ni la latencia. Quedan por probar el mando físico, dos personas a la vez, el sonido en altavoces reales y la pantalla táctil de un móvil. Las zonas de impacto son aproximaciones geométricas al dibujo.

Cada jefe dispone de 16 poses nuevas y de dibujos complementarios. Comparte gestos y efectos entre varias acciones. El reloj reutiliza el decorado de la torre al final y Medianoche hereda el escenario de la fase III. Los sonidos son sintetizados. Para ampliar cada acción con más fotogramas se incluye PROMPTS.md.

## Propuestas posteriores

14. Guardar los cinco segundos previos a una derrota para repetir esa situación en el ensayo.
15. Ensayar parejas de ataques desde distintos puntos y detectar aterrizajes sin salida.
16. Añadir contrarrelojes de plataformas sin disparar y una medalla por jefe.
