# Sistema de Préstamo de Netbooks Escolares 🖥️

Sistema web completo para gestionar el préstamo de 30 netbooks escolares entre docentes.

## 📋 Características Principales

### ✅ Registro de Préstamos
- Registro fácil del docente (nombre, apellido, curso y división)
- Selección de 1 o varias netbooks disponibles
- Fechas de préstamo y devolución estimada
- Campo de observaciones adicionales
- Generación automática de ID único para cada préstamo

### 📊 Historial de Préstamos
- Visualización completa de todos los préstamos registrados
- Búsqueda por nombre o apellido del docente
- Filtrado por estado (activos, vencidos, devueltos)
- Identificación visual del estado de cada préstamo
- Información detallada de cada préstamo
- Opción de marcar netbooks como devueltas

### 🔐 Panel de Administración
- **Eliminación de préstamos**: Requiere contraseña (4163)
- **Estadísticas en tiempo real**: Total de netbooks, disponibles, prestadas
- **Limpieza de datos**: Opción para resetear el sistema completo
- Control de acceso mediante contraseña

## 🚀 Cómo Usar

### Para Docentes:

1. **Nuevo Préstamo**
   - Ingresa tu nombre y apellido
   - Selecciona tu curso y división
   - Elige las netbooks que necesitas (mínimo 1)
   - Define fechas de préstamo y devolución
   - Agrega observaciones si lo deseas
   - Haz clic en "Registrar Préstamo"

2. **Ver Historial**
   - Accede a la pestaña "Historial"
   - Busca por nombre o apellido
   - Filtra por estado del préstamo
   - Marca como devuelto cuando termines

### Para Administradores:

1. **Eliminar Préstamo**
   - Ve a "Administración"
   - Ingresa el ID del préstamo (ej: P001)
   - Introduce la clave de administrador: **4163**
   - Confirma la eliminación

2. **Ver Estadísticas**
   - Visualiza el estado de las netbooks
   - Total de préstamos registrados

3. **Limpiar Sistema**
   - Usa la opción "Limpiar Todo" con la contraseña 4163
   - Se eliminará toda la información (¡usar con cuidado!)

## 📱 Características Técnicas

- **Interfaz responsiva**: Funciona en cualquier dispositivo
- **Almacenamiento local**: Los datos se guardan en el navegador
- **Sin dependencias externas**: HTML, CSS y JavaScript puro
- **Interfaz intuitiva**: Fácil de usar sin capacitación
- **Estados dinámicos**: Detecta automáticamente préstamos vencidos

## 🔧 Contraseña de Administrador

**Clave**: `4163`

Utiliza esta contraseña para:
- Eliminar préstamos del sistema
- Limpiar todos los datos

## 📊 Estados de Préstamos

- **ACTIVO** 🟢: Préstamo vigente dentro de fechas
- **VENCIDO** 🟡: Préstamo que superó la fecha de devolución
- **DEVUELTO** 🔵: Netbooks devueltas correctamente

## 📁 Archivos del Proyecto

```
sistema-prestamos-netbooks/
├── index.html      # Estructura HTML principal
├── styles.css      # Estilos y diseño responsivo
├── script.js       # Lógica y funcionalidad
└── README.md       # Este archivo
```

## 🎨 Colores y Diseño

El sistema utiliza una paleta de colores profesional:
- **Azul**: Color principal (#2196F3)
- **Verde**: Confirmaciones (#4CAF50)
- **Rojo**: Alertas/Eliminar (#f44336)
- **Gradientes**: Para una interfaz moderna

## 💾 Almacenamiento de Datos

Todos los datos se guardan en **LocalStorage** del navegador:
- Ningún servidor externo requerido
- Privacidad garantizada
- Datos persistentes incluso después de cerrar el navegador

## ⚠️ Importante

- Realiza copias de seguridad regularmente
- La contraseña del admin debe mantenerse segura
- Los datos se eliminan si se limpia el almacenamiento del navegador

## 🐛 Solución de Problemas

**¿Los datos desaparecieron?**
- Verifica que no hayas limpiado el almacenamiento del navegador

**¿Olvidaste la contraseña?**
- La contraseña predefinida es: `4163`
- Si la modificaste, necesitarás acceso a la base de datos

**¿No puedo registrar más de 30 netbooks?**
- El sistema está configurado para máximo 30 netbooks
- Edita `TOTAL_NETBOOKS` en `script.js` si lo necesitas cambiar

## 📞 Soporte

Para problemas o sugerencias, contacta al administrador del sistema.

---

**Desarrollado con ❤️ para instituciones educativas**

Última actualización: 2024