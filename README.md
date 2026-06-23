# Calculadora simple (en español)

Proyecto mínimo que expone cuatro funciones puras: `add`, `subtract`, `multiply`, `divide`.

Características
- Validación de tipos: todas las funciones verifican que los argumentos sean `number` y lanzan `TypeError` en caso contrario.
- Manejo de división por cero: `divide` lanza `RangeError` si el divisor es `0`.
- JSDoc incluido en `calculator.js`.

Archivos
- `calculator.js`: implementación y documentación JSDoc en español.
- `test-calculator.js`: pruebas sencillas usando `assert` de Node.js.

Uso
1. Abrir una terminal en el directorio del proyecto:

```bash
cd "c:\Users\laboratorios-pta\Desktop\Isi"
```

2. Ejecutar las pruebas:

```bash
node test-calculator.js
```

Salida esperada:

```
Todas las pruebas pasaron para calculator.js
```

Ejemplo rápido en una línea:

```bash
node -e "console.log(require('./calculator').add(2,3))"
```

Notas
- Este repositorio es intencionadamente pequeño para demostración y pruebas.
- Si quieres que ejecute las pruebas aquí y pegue la salida, dímelo.

Interfaz web
--------------
Hay una interfaz web simple incluida para probar la calculadora en el navegador.

Abrir localmente:

1. Desde el explorador de archivos, abre `index.html` (doble clic).
2. O desde PowerShell en el directorio del proyecto:

```powershell
Start-Process .\index.html
```

Servir con un servidor local (recomendado para algunos navegadores):

```bash
# Python 3
python -m http.server 8000
# luego abrir http://localhost:8000/index.html
```

Los archivos relevantes para la UI son `index.html`, `styles.css` y `app.js`.

