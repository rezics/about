import type { MiniSite } from '../schema';
import type { TrustStrings } from './trust';

const strings: TrustStrings = {
  contentsLabel: 'Contenido de esta página',
  hero: {
    headline: ['El origen', 'de un nombre.'],
    lede: 'Vuelve a la página donde figura un crédito. Comprueba la fuente y deja una pista para quien venga después.',
    example: 'Tu edición de bolsillo menciona a dos traductores. El catálogo solo a uno. Averigua qué respaldan las pruebas y sugiere una corrección.',
  },
  marks: {
    label: 'Fuentes',
    headline: 'Empieza por la portada interior.',
    lead: 'Una persona tradujo la novela. Otra tradujo el capítulo extra. Para reconocer a ambas, comprueba en qué texto trabajó cada una.',
    facts: [
      { title: 'Identifica la edición', body: 'Comprueba el ISBN, el idioma, la editorial y la impresión. Una edición posterior puede añadir un capítulo.' },
      { title: 'Lee el crédito', body: 'En Detalles, busca al traductor y elige Por qué este valor para examinar las referencias.' },
      { title: 'Comprueba la cobertura', body: 'En Fuentes, abre Cobertura. Busca las referencias que respaldan este crédito concreto.' },
      { title: 'Lee el original', body: 'Una página de la editorial puede nombrar al traductor de la novela sin decir nada sobre la coda.' },
      { title: 'Consulta el capítulo', body: 'Comprueba el crédito impreso junto a «The Passenger». Podría usar un seudónimo.' },
      { title: 'Deja margen para la duda', body: 'Si dos personas comparten nombre, consulta sus demás créditos antes de vincular a una de ellas con este capítulo.' },
    ],
  },
  imports: {
    label: 'Wiki',
    headline: 'Reconoce al segundo traductor.',
    lead: 'Lleva las pruebas a la entrada que describen. Una afirmación sobre la coda corresponde a ese capítulo en la edición correcta.',
    facts: [
      { title: 'Busca la entrada', body: 'Vuelve al capítulo desde el libro. Busca una coincidencia antes de añadir una entrada que falte.' },
      { title: 'Sugiere un cambio', body: 'Inicia sesión y elige Proponer corrección junto al dato. Compara el crédito actual con tu ejemplar.' },
      { title: 'Cita lo que viste', body: 'Indica la edición y la página. Conserva el nombre tal como está impreso junto a la persona que identifica.' },
      { title: 'Revisa la propuesta', body: 'Comprueba que el cambio deje intacto el crédito del resto del libro.' },
      { title: 'Sigue la decisión', body: 'Envía la propuesta y guarda el comprobante. Usa Estado de la propuesta o Historial para volver al cambio.' },
      { title: 'Corrige un error', body: 'Si citaste la impresión equivocada, busca Retirar contribución en el comprobante.' },
    ],
  },
  humans: {
    label: 'Moderación',
    trail: {
      label: 'Ejemplo de un lector que denuncia un spoiler',
      stages: ['Lector', 'Moderador', 'Autoría'],
    },
    headline: 'Un crédito en disputa y una norma incumplida requieren respuestas distintas.',
    lead: 'Usa la wiki para corregir un dato. Si alguien publica el final en un debate sin spoilers, denuncia esa respuesta para que se revise.',
    facts: [
      { title: 'Elige la respuesta', body: 'Abre Denunciar. Selecciona la norma de la comunidad correspondiente, si aparece, y explica dónde está el spoiler.' },
      { title: 'Revisa el texto', body: 'El moderador contrasta la respuesta con la norma y decide si intervenir.' },
      { title: 'Lee la decisión', body: 'En la bandeja de entrada, consulta el motivo y los plazos. Si puedes apelar, explica qué se debería reconsiderar.' },
      { title: 'Volver a una denuncia', body: 'Quien denuncia puede abrir Mis denuncias para consultar el comprobante aunque la respuesta deje de estar disponible.' },
      { title: 'Volver a una apelación', body: 'El autor puede reabrir la decisión para consultar el resultado. El grupo responsable de la medida original tramita la apelación.' },
    ],
  },
  numbers: {
    label: 'Pruebas',
    headline: 'Cuenta las fuentes de la afirmación.',
    lead: 'Una bibliografía larga puede basarse en una sola prueba. Sigue este ejemplo hasta el crédito impreso.',
    figures: [
      { value: '1', unit: 'novela', body: 'La historia aparece por entregas y después en papel.' },
      { value: '2', unit: 'ediciones', body: 'Solo la edición de bolsillo incluye la escena extra.' },
      { value: '2', unit: 'traductores', body: 'Uno tradujo las entregas y el otro la coda.' },
      { value: '3', unit: 'artículos', body: 'Cada uno repite el anuncio de la editorial sobre la versión por entregas.' },
      { value: '1', unit: 'anuncio', body: 'Los tres artículos se basan en una sola fuente para ese primer crédito.' },
      { value: '1', unit: 'crédito impreso', body: 'La propia coda nombra al segundo traductor en la página 217.' },
    ],
    note: 'Los artículos ayudan a rastrear la primera traducción. Para comprobar la segunda, abre la edición de bolsillo.',
  },
  views: {
    label: 'Distintas perspectivas',
    headline: 'Dos clubes pueden interpretar las mismas pruebas de forma distinta.',
    lead: 'Global es la selección compartida de datos de la wiki. Un Realm puede elegir una vista editorial propia. Comprueba qué vista lees antes de proponer un cambio.',
    facts: [
      { title: 'La entrada compartida', body: 'El catálogo vincula ambas ediciones a la misma novela.' },
      { title: 'Un club', body: 'Un grupo de debate podría seguir la elección compartida para el nombre del traductor.' },
      { title: 'Otro club', body: 'Un círculo de traducción podría preferir otra grafía documentada.' },
      { title: 'Una propuesta aceptada', body: 'Un editor puede aceptar pruebas antes de elegir otro valor para mostrar.' },
      { title: 'Un campo ausente', body: 'Un grupo puede ocultar un campo en su vista. Otra vista puede seguir mostrándolo.' },
      { title: 'Una pregunta nueva', body: 'Comenta en un hilo cómo cambia el final la segunda traducción. Una reseña puede explicar tu interpretación.' },
    ],
  },
  privacy: {
    label: 'Notas privadas',
    headline: 'Comparte el hallazgo que elijas.',
    facts: [
      { title: 'Escribe un apunte', body: 'En Notas, guarda una reflexión privada y enlaza el libro. El apunte sigue en privado.' },
      { title: 'Construye un argumento', body: 'Elige un cuaderno sin compartir. Inserta en una nota nueva solo el pasaje del apunte que necesites.' },
      { title: 'Compara pruebas', body: 'En Investigación, selecciona pasajes publicados. Marca si cada uno respalda o cuestiona la afirmación o si no es concluyente.' },
      { title: 'Conserva una referencia', body: 'Cita una revisión guardada cuando importe la redacción exacta. Un enlace dinámico refleja los cambios posteriores.' },
      { title: 'Publica una revisión', body: 'Revisa la nota elegida y sus enlaces. La selección publicada excluye tus demás borradores privados.' },
      { title: 'Vuelve a leerla', body: 'Abre la nota publicada como lector. Quien siga una cita aún necesitará acceso a su fuente.' },
    ],
  },
  family: { closing: 'Lleva una corrección a la wiki.' },
};

export default {
  id: 'trust',
  base: '/engine/trust/',
  name: 'Fuentes y revisión',
  theme: { module: 'trust' },
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: {
        title: 'Fuentes y revisión en REZICS',
        description: 'Examina las pruebas de un crédito, envía una corrección a la wiki y sigue su revisión. Descubre cuándo denunciar una publicación y cómo compartir notas seleccionadas.',
      },
    },
  ],
  strings,
} satisfies MiniSite<TrustStrings>;
