# 🎓 Explicación Pedagógica: Migración de Funciones a Clases

## ¿QUÉ PROBLEMA RESUELVE ESTE PROYECTO?

Imagina que tienes una tienda online. Necesitas gestionar productos:
- Guardarlos
- Buscarlos
- Actualizarlos
- Crearlos

El problema es: **¿dónde guardas los productos?**

Hay dos opciones:
1. **En memoria** (RAM): rápido, pero se pierde cuando cierras el programa
2. **En una API externa** (internet): persistente, pero requiere internet

El proyecto soluciona esto usando un **contrato (interfaz)** que dice
"no me importa DÓNDE guardas los productos, solo cumpla estas reglas".
Así puedes cambiar de memoria a API sin tocar el resto del código.

Esto se llama: **Principio de Inversión de Dependencias (DIP)**

## ARCHIVOS QUE DEBES VER

1. `01-problema.ts` → Sin interfaces: el código está acoplado
2. `02-solucion-interfaz.ts` → Con interfaz: código desacoplado
3. `03-servicio-memoria.ts` → Implementación en memoria
4. `04-servicio-http.ts` → Implementación con API real
5. `05-demo-completo.ts` → Todo junto, intercambiando servicios
