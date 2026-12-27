import type { MiniSite } from '../schema';
import type { RoadmapStrings } from './roadmap';

export default {
  id: 'roadmap',
  base: '/roadmap/',
  name: 'Hoja de ruta',
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'La hoja de ruta de REZICS',
        description: 'Los libros y las novelas alojadas encabezan la primera versión pública. Descubre qué pueden esperar lectores, autores y grupos de lectura y qué ideas siguen en estudio.',
      },
    },
  ],
  strings: {
    hero: {
      headline: 'Primero, los libros.',
      lede: 'REZICS está en desarrollo. La primera versión pública se centrará en encontrar libros, leer capítulos disponibles y publicar los tuyos.',
      alt: 'Se desenrolla una larga tira de papel gris oscuro con una serie de marcadores de papel de colores.',
    },
    order: {
      label: 'Primera versión pública',
      headline: 'De la primera página a la próxima visita.',
      lead: 'Queremos que merezca la pena volver a un libro, tanto si está en tu estantería como si su autor lo publica aquí.',
      steps: [
        { title: 'Busca tu edición', body: 'Empieza por el título o el ISBN. Contrasta el idioma, el crédito de traducción y el orden de los capítulos con tu ejemplar.' },
        { title: 'Lee o juega', body: 'Abre el texto disponible en el lector. En un librojuego, sigue una opción o consulta otro capítulo sin cambiar tu ruta guardada.' },
        { title: 'Guarda tu posición', body: 'Registra en Biblioteca un libro de bolsillo prestado. Usa Continuar para reabrir una sesión de lectura.' },
        { title: 'Compara notas', body: 'Guarda una reflexión privada, propón una corrección en la wiki o comenta un final con un grupo de lectura.' },
        { title: 'Publica un capítulo', body: 'Escribe en Studio, elige qué versión guardada publicar y comprueba el resultado en el lector.' },
      ],
    },
    further: {
      label: 'Tras el lanzamiento',
      headline: 'Algunas herramientas tienen otro calendario.',
      lead: 'Una guía puede describir trabajo aún en desarrollo. Esto queda fuera de la primera versión pública.',
      items: [
        { title: 'Transferencias de biblioteca', body: 'La importación de historiales de lectura de otros catálogos y la exportación de una biblioteca personal se prevén para una versión posterior.' },
        { title: 'Más formas de buscar', body: 'Los filtros avanzados y la ordenación de libros por las puntuaciones de una comunidad concreta llegarán después.' },
        { title: 'Listas en vivo en Zones', body: 'Un club puede empezar con páginas propias. Insertar un catálogo o una colección que cambian requiere acceso aparte.' },
        { title: 'Mensajes privados', body: 'La primera versión se centra en los hilos de debate y los avisos en la bandeja de entrada. La mensajería directa seguirá cerrada.' },
        { title: 'Compras', body: 'Biblioteca permite registrar un ejemplar que ya tienes. La compra, los pedidos y los pagos a creadores seguirán cerrados.' },
        { title: 'Vault', body: 'La beta alojada de Vault tiene su propia lista de acceso. Una cuenta de REZICS por sí sola no basta para entrar.' },
      ],
    },
    statement: ['¿Qué podrías descubrir mañana', 'sobre un libro que terminaste hace diez años?'],
    promises: {
      label: 'A largo plazo',
      headline: 'Conexiones que vale la pena explorar.',
      lead: 'Estas preguntas orientan el trabajo. Cada una requiere pruebas antes de incorporarse a un producto público.',
      items: [
        { title: 'Tras los créditos', body: 'Una serie cambia el orden de dos capítulos. ¿Dónde debe retomar la novela quien terminó la serie?' },
        { title: 'Una melodía conocida', body: 'La misma melodía abre un juego y cierra una película. ¿Oyes la misma grabación o dos interpretaciones?' },
        { title: 'Otro nombre', body: 'Un traductor firma un guion con seudónimo. ¿Qué crédito vincula la película con el libro de tu estantería?' },
        { title: 'Una segunda opinión', body: 'Dos laboratorios dan distintas puntuaciones al mismo modelo. ¿Probaron la misma versión en las mismas condiciones?' },
        { title: 'Un lugar de la historia', body: 'Tres pueblos comparten nombre. ¿Cuál aparece en el mapa que viene dentro de la edición original?' },
      ],
    },
    constant: {
      label: 'Qué se conserva',
      headline: 'Guarda los detalles que lo hicieron tuyo.',
      items: [
        { title: 'La edición exacta', body: 'Una impresión posterior puede mover un pasaje. Tu cita sigue necesitando la página del ejemplar que leíste.' },
        { title: 'Las pruebas', body: 'Una nueva fuente podría resolver una vieja disputa. Quien lee debería poder ver qué respalda una corrección.' },
        { title: 'Tu propia estantería', body: 'Regalar un libro no tiene por qué borrar las notas que tomaste al leerlo.' },
        { title: 'La opinión del club', body: 'Dos grupos pueden discrepar sobre la misma historia y mantener sus propios debates.' },
        { title: 'Acceso a la obra', body: 'Queremos ofrecer más obras directamente. La disponibilidad depende de los derechos de cada versión, idioma y territorio.' },
      ],
    },
    closing: 'Consulta qué cubre la primera versión.',
  },
} satisfies MiniSite<RoadmapStrings>;
