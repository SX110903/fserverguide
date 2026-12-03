export const templates = {
  ensenar: {
    title: "Enseñar una mecánica",
    audience: "Cualquier jugador",
    text: `**Cómo jugar · [mecánica]**
**Sirve para** [objetivo del personaje]
**Necesitas** [cuenta admitida, rol de juego, objetos y acompañantes]
**Empieza en** [lugar o menú]
**Controles** [tecla, pulsar o mantener y contexto]
**Recorrido**
1. [Primer paso]
2. [Acción principal]
3. [Cómo terminar o salir]
**Qué deberías ver** [señal visible de éxito]
**Si no aparece** [condición que revisar]
**Ficha de la guía** [enlace a la ficha]`,
  },
  prueba: {
    title: "Coordinar una prueba",
    audience: "Jugadores y staff",
    text: `**Prueba de juego · [sistema y objetivo]**
**Fecha, hora y zona horaria** [día, hora y zona]
**Coordinación y participantes** [alias de prueba, roles de juego]
**Preparación de jugador** [cuentas admitidas, lugar, estado, objetos y saldo de ensayo]
**Acción de staff, si hace falta** [indica qué prepara el propietario, Laurodrix (laurodrixz) o PaleNewt0897]
**Pasos reproducibles**
1. [Acción del primer personaje]
2. [Acción del segundo, si hace falta]
3. [Cierre o reconexión si procede]
**Resultado esperado** [qué debe observar cada participante]
**Resultado observado** [hechos y quién los vio]
**Estado** [pendiente / comprobado en FiveM / fallo]
**Evidencia** [si hay fallo, vídeo oculto obligatorio y minuto:segundo]
**Limpieza** [qué se devolvió, cerró o restauró]
**Pendiente** [qué falta y qué roles se necesitan]`,
  },
  error: {
    title: "Reportar un error",
    audience: "Cualquier jugador",
    text: `**Fallo · [sistema y resumen]**
**Sistema o ficha** [nombre]
**Fecha, hora y zona horaria** [día, hora y zona]
**Rol y condiciones iniciales** [cuenta admitida o fallo de acceso, rol, servicio, lugar, objetos y participantes necesarios]
**Pasos exactos**
1. [Desde dónde empiezas]
2. [Qué haces, con qué tecla y si la pulsas o mantienes]
3. [En qué punto aparece el fallo]
**Resultado esperado** [qué debería ocurrir]
**Resultado observado** [qué ocurrió y mensaje en pantalla]
**Frecuencia** [intentos con fallo / intentos totales]
**Impacto** [qué impide hacer y a quién afecta]
**Versión, si se conoce** [versión o «desconocida»]
**Vídeo del fallo (obligatorio)** [pega el enlace al vídeo oculto o no listado]
**Minuto:segundo exacto** [mm:ss]
**Acceso al vídeo** [comprobado en incógnito, sin iniciar sesión ni pedir permiso]`,
  },
};

export function exampleReport(videoURL) {
  return `**EJEMPLO SIMULADO · El menú del mostrador no se abre**
**Sistema o ficha** Interacciones cercanas
**Fecha, hora y zona horaria** 03/12/2026, 18:20 CET (UTC+1). Fecha ficticia.
**Rol y condiciones iniciales** Civil, a pie, junto al mostrador, con el móvil y el inventario cerrados.
**Pasos exactos**
1. Acercarse a la ventanilla hasta ver «E · Hablar».
2. Pulsar E una vez con el aviso visible.
3. Esperar tres segundos delante del mostrador.
**Resultado esperado** Se abre la conversación.
**Resultado observado** El aviso continúa y la conversación no aparece.
**Frecuencia** 2 de 2 intentos en este ejemplo.
**Impacto** El personaje no puede hablar con la ventanilla.
**Versión, si se conoce** Desconocida.
**Vídeo del fallo (obligatorio)** ${videoURL}
**Minuto:segundo exacto** 00:08
**Acceso al vídeo** Enlace directo a la simulación, sin inicio de sesión.`;
}
