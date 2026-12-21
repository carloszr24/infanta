/*
 * BORRADOR. Debe revisarlo el titular (o su asesoría) antes de publicar.
 * {companyName}, {taxId}, etc. se rellenan desde site.ts.
 */
export type LegalDoc = 'avisoLegal' | 'privacidad' | 'cookies'
type Text = { title: string; sections: [heading: string, body: string][] }

export const legalTexts: Record<LegalDoc, Text> = {
  avisoLegal: {
    title: 'Aviso legal',
    sections: [
      ['Titular', 'Este sitio ({domain}) pertenece a {companyName}, NIF {taxId}, con domicilio en {companyAddress}. Datos registrales: {registry}. Contacto: {email}. Nombre comercial: {name}.'],
      ['Objeto', 'La web informa sobre el restaurante y sobre cómo reservar. Usarla implica aceptar este aviso.'],
      ['Propiedad intelectual', 'Los textos, fotografías, logotipos y el diseño pertenecen al titular o se usan con permiso. No pueden reproducirse sin autorización.'],
      ['Responsabilidad', 'El titular no responde de los contenidos ni del funcionamiento de las webs de terceros enlazadas o incrustadas.'],
      ['Ley aplicable', 'Este aviso se rige por la legislación española.'],
    ],
  },
  privacidad: {
    title: 'Política de privacidad',
    sections: [
      ['Responsable', '{companyName}, NIF {taxId}, {companyAddress}. Contacto: {email}.'],
      ['Qué datos y para qué', 'Los que nos facilites al escribir o llamar, y los del formulario de reserva (nombre, teléfono, día, hora, número de personas y comentarios), para responderte y gestionar la reserva. La web no guarda esos datos: el formulario los envía al correo del restaurante a través del servicio Web3Forms. Si incluyes datos de salud, como alergias, solo se usan para atender tu visita. Con tu permiso, datos de navegación para medir las visitas.'],
      ['Base jurídica', 'La atención de tu solicitud y la gestión de la reserva; para la analítica, tu consentimiento.'],
      ['Destinatarios', 'Web3Forms (Web3Creative, India, con servidores en Estados Unidos, fuera del Espacio Económico Europeo), que reenvía el formulario de reserva y conserva una copia por un tiempo limitado; WhatsApp (Meta), si nos escribes por ese canal; los proveedores de alojamiento web y analítica que prestan el servicio, y las administraciones cuando lo exija la ley.'],
      ['Conservación', 'Durante el tiempo necesario para atender la solicitud y los plazos legales aplicables.'],
      ['Tus derechos', 'Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a {email}, y reclamar ante la Agencia Española de Protección de Datos.'],
    ],
  },
  cookies: {
    title: 'Política de cookies',
    sections: [
      ['Qué son', 'Pequeños archivos o datos que la web guarda en tu navegador.'],
      ['Propias y necesarias', 'Guardamos tu decisión sobre las cookies en el almacenamiento local del navegador.'],
      ['Analítica (solo si aceptas)', 'Google Analytics 4 usa las cookies _ga y _ga_* (hasta 2 años) para distinguir visitas. Si no aceptas, no se carga.'],
      ['Terceros incrustados', 'En la página de reservas, el mapa de Google puede usar sus propias cookies, según su política.'],
      ['Cambiar tu decisión', 'Usa «Configurar cookies» al pie de la página. Al rechazar se borran las cookies de analítica.'],
    ],
  },
}
