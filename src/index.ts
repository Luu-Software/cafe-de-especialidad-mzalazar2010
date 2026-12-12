import { preguntar } from './lib/consola.ts';

let totalTexto: string = preguntar('Total de la cuenta: ');
let esEstudiante: string = preguntar('¿Son estudiantes de ORT? si/no: ');
let personasTexto: string = preguntar('Dividir la cuenta entre: ');

// paso los textos a numeros
let total: number = Number(totalTexto);
let personas: number = Number(personasTexto);

// si son de ORT tienen 10% de descuento
if (esEstudiante === 'si') {
  total = total * 0.9;
}

let totalPorPersona: number = total / personas;
console.log(`Total por persona: $${totalPorPersona}`);
