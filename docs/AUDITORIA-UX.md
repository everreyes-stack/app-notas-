# Auditoria UX de App Notas

## Heuristicas de Nielsen

| Heuristica | Problema que encontre | Solucion que aplique |
|------------|-----------------------|----------------------|
| Visibilidad del estado | Al pulsar Agregar no aparece ningun mensaje | Mensaje "Nota agregada" y "Nota eliminada" |
| Coincidencia con el mundo real | El boton dice Agregar y no explica que agrega | El boton dice "Agregar nota" |
| Control y libertad | No se puede borrar ni deshacer una nota | Boton Eliminar y boton Deshacer |
| Prevencion de errores | Se puede agregar una nota vacia | El boton se desactiva si el campo esta vacio |
| Reconocer, no recordar | El placeholder desaparece al escribir | Label visible "Nueva nota" |

## Leyes de usabilidad

| Ley | Cambio |
|-----|--------|
| Ley de Fitts | Boton Agregar grande, de 44px de alto y todo el ancho |
| Ley de Hick | Cada nota tiene una sola accion: Eliminar |
| Ley de Miller | La pantalla se divide en dos bloques: Nueva nota y Mis notas |

## Lighthouse antes y despues

Antes:

![Lighthouse antes](img/lighthouse-antes.png)


Despues:

![Lighthouse despues](img/lighthouse-despues.png)