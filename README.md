# Proyecto de Pruebas de Integración con Cypress

Este proyecto es un ejemplo práctico para aprender pruebas de integración con APIs usando Cypress. Incluye un frontend simple que consume la API pública de JSONPlaceholder y tests automatizados que validan tanto la API como la interfaz de usuario.

## 📋 Descripción

El proyecto consta de:
- **Frontend**: Una página HTML que muestra una lista de usuarios obtenidos de la API `https://jsonplaceholder.typicode.com/users`
- **Tests de Cypress**: Pruebas automatizadas que validan la API, la UI y incluyen mocking de datos

## 🚀 Instalación

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm (viene incluido con Node.js)

### Pasos de instalación

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en un repositorio
   git clone <url-del-repositorio>
   cd Actividad-Cypress
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

## 📁 Estructura del Proyecto

```
Actividad-Cypress/
├── index.html              # Página principal que muestra usuarios
├── package.json            # Configuración del proyecto y dependencias
├── cypress.config.js       # Configuración de Cypress
├── cypress/
│   └── e2e/
│       └── users.cy.js     # Tests de integración
└── README.md              # Este archivo
```

## 🖥️ Ejecución del Proyecto

### Ver la página web
1. Abrir el archivo `index.html` en un navegador web
2. La página cargará automáticamente los usuarios desde la API

### Ejecutar los tests con Cypress

#### Modo Interactivo (Recomendado para desarrollo)
```bash
npx cypress open
```
- Se abrirá la interfaz gráfica de Cypress
- Selecciona "E2E Testing"
- Elige un navegador (Chrome recomendado)
- Haz clic en `users.cy.js` para ejecutar los tests

#### Modo Headless (Para CI/CD o ejecución rápida)
```bash
npx cypress run
```
- Los tests se ejecutarán en la terminal sin interfaz gráfica
- Ideal para integración continua

## 🧪 Tests Incluidos

### 1. Test de API
- **Descripción**: Realiza una petición GET a la API de usuarios
- **Validaciones**:
  - Status code 200
  - Respuesta es un array
  - Contiene al menos un usuario
  - Estructura correcta de los datos

### 2. Test de UI
- **Descripción**: Valida que la página muestre correctamente los usuarios
- **Validaciones**:
  - La página carga correctamente
  - La lista de usuarios se renderiza
  - Se muestran al menos 5 usuarios
  - Cada elemento de la lista contiene texto

### 3. Test con Mock
- **Descripción**: Intercepta la llamada a la API y devuelve datos falsos
- **Validaciones**:
  - El mock funciona correctamente
  - Se muestra exactamente un usuario falso
  - El nombre "Usuario Falso" aparece en la lista

### 4. Test de Manejo de Errores
- **Descripción**: Simula un error de la API y valida el manejo
- **Validaciones**:
  - Se muestra un mensaje de error apropiado
  - La UI maneja graciosamente los errores

## 📊 Interpretación de Resultados

### ✅ Tests Exitosos (Verde)
- **En modo interactivo**: Los tests aparecen con un ícono verde ✓
- **En modo headless**: Se muestra "✓" en la terminal
- **Significado**: El test pasó todas las validaciones

### ❌ Tests Fallidos (Rojo)
- **En modo interactivo**: Los tests aparecen con un ícono rojo ✗
- **En modo headless**: Se muestra "✗" en la terminal con detalles del error
- **Significado**: El test falló en alguna validación

### 📈 Reporte de Resultados
Al final de la ejecución verás un resumen como:
```
┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Tests:        4                                                                                │
│ Passing:      4                                                                                │
│ Failing:      0                                                                                │
│ Pending:      0                                                                                │
│ Skipped:      0                                                                                │
│ Screenshots:  0                                                                                │
│ Video:        false                                                                            │
│ Duration:     X seconds                                                                        │
│ Spec Ran:     users.cy.js                                                                     │
└────────────────────────────────────────────────────────────────────────────────────────────────┘
```

## 🛠️ Comandos Útiles

```bash
# Instalar dependencias
npm install

# Abrir Cypress en modo interactivo
npx cypress open

# Ejecutar tests en modo headless
npx cypress run

# Ejecutar un test específico
npx cypress run --spec "cypress/e2e/users.cy.js"

# Ejecutar tests en un navegador específico
npx cypress run --browser chrome
```

## 🔧 Configuración Adicional

### Modificar la configuración de Cypress
Edita el archivo `cypress.config.js` para:
- Cambiar timeouts
- Modificar la resolución de pantalla
- Habilitar/deshabilitar videos y screenshots
- Configurar URLs base

### Agregar más tests
1. Crea nuevos archivos `.cy.js` en la carpeta `cypress/e2e/`
2. Sigue la estructura de los tests existentes
3. Ejecuta `npx cypress open` para ver los nuevos tests
