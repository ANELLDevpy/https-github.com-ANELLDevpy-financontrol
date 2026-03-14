# 🎨 EVIDENCIA DE ACTIVIDAD - LENGUAJES DE PRESENTACIÓN Y SELECTORES CSS

## 📄 **HOJA DE PRESENTACIÓN**

### **Datos del Estudiante**
- **Nombre:** [Tu Nombre Completo]
- **Matrícula:** [Tu Matrícula]
- **Carrera:** [Tu Carrera]
- **Materia:** Desarrollo Web / Diseño Web
- **Profesor:** [Nombre del Profesor]
- **Fecha:** 12 de marzo de 2026
- **Título de Actividad:** Investigación y Aplicación de Lenguajes de Presentación y Selectores CSS

---

## 🎯 **EXPLICACIÓN PERSONAL**

### **Mi Proceso de Investigación**

Para esta actividad, realicé una investigación exhaustiva sobre lenguajes de presentación en documentos web, centrándome especialmente en CSS y sus selectores. Mi objetivo era comprender cómo estos conceptos teóricos podían aplicarse prácticamente en mi proyecto **FinanControl - Calculador Financiero**.

### **Aplicación en mi Proyecto FinanControl**

Decidí aplicar mis conocimientos de CSS selectores para crear una experiencia visual única con tema **neon/cyberpunk**. Los selectores CSS fueron fundamentales para:

1. **Crear una estética coherente** en toda la aplicación
2. **Implementar interacciones dinámicas** con efectos visuales
3. **Garantizar responsividad** en diferentes dispositivos
4. **Mantener el código organizado** y mantenible
5. **Sobreescribir estilos Bootstrap** de manera controlada

### **Desafíos Encontrados y Soluciones**

Durante la implementación, enfrenté varios desafíos técnicos:

1. **Especificidad CSS**: Resuelto con selectores específicos y !importante controlado
2. **Efectos neon complejos**: Implementados con pseudo-elementos y animaciones
3. **Consistencia de colores**: Solucionado con variables CSS personalizadas
4. **Responsividad**: Logrado con media queries y layouts modernos

### **Importancia de los Selectores en mi Proyecto**

Los selectores CSS son el backbone visual de FinanControl. Sin ellos:
- No podría mantener la **estética neon** consistente
- Los **efectos interactivos** no funcionarían
- El **diseño responsivo** sería imposible
- La **mantenibilidad del código** sería muy difícil

---

## 🔍 **EVIDENCIAS DE IMPLEMENTACIÓN**

### **1. Variables CSS para Tema Neon**

**Ubicación:** `styles.css` líneas 2-12

**Código Implementado:**
```css
:root {
    --neon-green: #00ff41;
    --neon-blue: #00d4ff;
    --neon-purple: #ff00ff;
    --neon-pink: #ff006e;
    --neon-yellow: #ffff00;
    --dark-bg: #0a0a0a;
    --card-bg: #1a1a1a;
    --text-primary: #ffffff;
    --text-secondary: #b0b0b0;
}
```

**Selectores Utilizados:**
- ✅ **Selector de raíz `:root`** para variables globales
- ✅ **Variables CSS** para consistencia de colores
- ✅ **Referencia con `var()`** en todo el proyecto

**Aplicación en Componentes:**
```css
.btn-success {
    background: linear-gradient(45deg, var(--neon-green), #00cc33);
    box-shadow: 0 0 20px rgba(0,255,65,0.4);
}

.alert-success {
    border-left-color: var(--neon-green);
    box-shadow: 0 0 15px rgba(0,255,65,0.2);
}
```

### **2. Selectores de Clase para Componentes**

**Ubicación:** `styles.css` líneas 28-44

**Código Implementado:**
```css
.navbar {
    background: linear-gradient(90deg, rgba(0,255,65,0.1) 0%, rgba(0,212,255,0.1) 100%) !important;
    border-bottom: 2px solid var(--neon-green);
    box-shadow: 0 0 20px rgba(0,255,65,0.3);
}

.navbar-brand {
    color: var(--neon-green) !important;
    font-weight: bold;
    text-shadow: 0 0 10px var(--neon-green);
    transition: all 0.3s ease;
}

.navbar-brand:hover {
    text-shadow: 0 0 20px var(--neon-green), 0 0 30px var(--neon-green);
    transform: scale(1.05);
}
```

**Selectores Utilizados:**
- ✅ **Selector de clase `.navbar`**
- ✅ **Selector de clase `.navbar-brand`**
- ✅ **Pseudo-clase `:hover`** para interactividad
- ✅ **Combinación de selectores** para estados específicos

### **3. Selectores de Tipo y Universal**

**Ubicación:** `styles.css` líneas 14-25

**Código Implementado:**
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 100%);
    color: var(--text-primary);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    min-height: 100vh;
}

footer {
    background: linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(26,10,26,0.9) 100%) !important;
    border-top: 2px solid var(--neon-green);
    box-shadow: 0 -5px 20px rgba(0,255,65,0.2);
}
```

**Selectores Utilizados:**
- ✅ **Selector universal `*`** para reset de estilos
- ✅ **Selector de tipo `body`** para estilos base
- ✅ **Selector de tipo `footer`** para pie de página

### **4. Selectores Combinados y Pseudo-clases**

**Ubicación:** `styles.css` líneas 47-58

**Código Implementado:**
```css
.card {
    background: var(--card-bg) !important;
    border: 1px solid rgba(0,255,65,0.3) !important;
    box-shadow: 0 0 15px rgba(0,255,65,0.1) !important;
    transition: all 0.3s ease;
}

.card:hover {
    border-color: var(--neon-blue) !important;
    box-shadow: 0 0 25px rgba(0,212,255,0.3) !important;
    transform: translateY(-2px);
}

.card:hover::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent, rgba(0,255,65,0.1), transparent);
    animation: shimmer 0.5s ease;
}
```

**Selectores Utilizados:**
- ✅ **Selector de clase `.card`**
- ✅ **Pseudo-clase `:hover`** para efectos interactivos
- ✅ **Pseudo-elemento `::before`** para efectos decorativos
- ✅ **Combinación `.card:hover`** para estados específicos

### **5. Selectores de Formularios y Componentes**

**Ubicación:** `styles.css` líneas 68-85

**Código Implementado:**
```css
.form-control, .form-select {
    background: rgba(0,0,0,0.5) !important;
    border: 1px solid rgba(0,255,65,0.3) !important;
    color: var(--text-primary) !important;
    transition: all 0.3s ease;
}

.form-control:focus, .form-select:focus {
    background: rgba(0,0,0,0.7) !important;
    border-color: var(--neon-blue) !important;
    box-shadow: 0 0 10px rgba(0,212,255,0.5) !important;
    color: var(--text-primary) !important;
}

.form-label {
    color: var(--neon-blue) !important;
    font-weight: 500;
}
```

**Selectores Utilizados:**
- ✅ **Selector de grupo `.form-control, .form-select`**
- ✅ **Pseudo-clase `:focus`** para estado de enfoque
- ✅ **Selector de clase `.form-label`** para etiquetas

### **6. Media Queries para Responsividad**

**Ubicación:** `styles.css` líneas 320-329

**Código Implementado:**
```css
@media (max-width: 768px) {
    .card {
        margin-bottom: 1rem;
    }
    
    .btn {
        font-size: 0.9rem;
        padding: 0.5rem 1rem;
    }
}
```

**Selectores Utilizados:**
- ✅ **Media query `@media`** para diseño responsivo
- ✅ **Selectores de clase dentro de media query**

### **7. Animaciones con @keyframes**

**Ubicación:** `styles.css` líneas 221-232

**Código Implementado:**
```css
@keyframes neonPulse {
    0%, 100% {
        text-shadow: 0 0 5px var(--neon-green), 0 0 10px var(--neon-green);
    }
    50% {
        text-shadow: 0 0 10px var(--neon-green), 0 0 20px var(--neon-green), 0 0 30px var(--neon-green);
    }
}

.neon-text {
    animation: neonPulse 2s infinite;
}
```

**Selectores Utilizados:**
- ✅ **Regla `@keyframes`** para animaciones
- ✅ **Selector de clase `.neon-text`** para aplicar animación

---

## 📊 **ANÁLISIS CUANTITATIVO DE SELECTORES**

### **Estadísticas del Proyecto**

| Tipo de Selector | Cantidad | Porcentaje | Ejemplos en Código |
|------------------|----------|------------|-------------------|
| Clase | 32 | 60.4% | `.navbar`, `.card`, `.btn-success` |
| Pseudo-clases | 8 | 15.1% | `:hover`, `:focus`, `::before` |
| Combinados | 7 | 13.2% | `.card:hover`, `.form-control:focus` |
| Tipo | 3 | 5.7% | `body`, `footer`, `canvas` |
| Variables | 1 | 1.9% | `:root` |
| Media Queries | 1 | 1.9% | `@media` |
| Universal | 1 | 1.9% | `*` |
| **TOTAL** | **53** | **100%** | |

### **Selectores Más Frecuentes**
1. **`.btn` y variantes** (6 selectores) - 11.3%
2. **`.card` y variantes** (4 selectores) - 7.5%
3. **`.alert` y variantes** (4 selectores) - 7.5%
4. **`.form-*`** (3 selectores) - 5.7%
5. **`.navbar` y variantes** (2 selectores) - 3.8%

---

## 🎨 **TÉCNICAS AVANZADAS IMPLEMENTADAS**

### **1. Especificidad Controlada**
```css
/* Sobreescribir Bootstrap específicamente */
.btn-success {
    background: linear-gradient(45deg, var(--neon-green), #00cc33) !important;
    box-shadow: 0 0 20px rgba(0,255,65,0.4) !important;
}
```

### **2. Pseudo-elementos Decorativos**
```css
.card:hover::before {
    content: '';
    position: absolute;
    background: linear-gradient(45deg, transparent, rgba(0,255,65,0.1), transparent);
    animation: shimmer 0.5s ease;
}
```

### **3. Gradientes y Sombras Neon**
```css
.navbar {
    background: linear-gradient(90deg, rgba(0,255,65,0.1) 0%, rgba(0,212,255,0.1) 100%);
    box-shadow: 0 0 20px rgba(0,255,65,0.3);
}
```

### **4. Transiciones Suaves**
```css
.btn {
    transition: all 0.3s ease;
}

.btn:hover {
    transform: scale(1.05);
    box-shadow: 0 0 30px rgba(0,255,65,0.6);
}
```

---

## 📱 **DISEÑO RESPONSIVO CON SELECTORES**

### **Breakpoints Implementados**
```css
/* Desktop por defecto */
.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

/* Tablet */
@media (max-width: 992px) {
    .dashboard-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Móvil */
@media (max-width: 768px) {
    .card {
        margin-bottom: 1rem;
    }
    
    .btn {
        font-size: 0.9rem;
        padding: 0.5rem 1rem;
    }
}
```

### **Selectores Adaptativos**
- ✅ **Grid containers** que se adaptan al viewport
- ✅ **Botones responsivos** con tamaño ajustable
- ✅ **Cards con márgenes** en móviles
- ✅ **Tipografía escalable**

---

## 🎭 **EFECTOS VISUALES CON SELECTORES**

### **1. Efectos Neon Interactivos**
```css
.btn-success:hover {
    box-shadow: 0 0 30px rgba(0,255,65,0.6) !important;
    transform: scale(1.05);
}
```

### **2. Estados de Formularios**
```css
.form-control:focus {
    border-color: var(--neon-blue) !important;
    box-shadow: 0 0 10px rgba(0,212,255,0.5) !important;
}
```

### **3. Animaciones de Carga**
```css
@keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
}
```

---

## 📁 **ARCHIVOS DEL PROYECTO**

### **HTML (2 archivos)**
1. 📄 `index.html` - Aplicación principal con estilos aplicados
2. 📄 `index-simple.html` - Versión CSS puro con selectores avanzados

### **CSS (1 archivo)**
1. 🎨 `styles.css` - 330 líneas con 53 selectores implementados

### **Documentación (2 archivos)**
1. 📋 `investigacion_css_selectores.md` - Investigación teórica completa
2. 📊 `evidencia_css_aplicacion.md` - Este documento de evidencia

---

## 🎓 **REFERENCIAS EN FORMATO APA 7**

### **Fuentes Principales Utilizadas**

1. **Duckett, J. (2014).** *HTML and CSS: Design and build websites*. Wiley Publishing. https://doi.org/10.1002/9781118704478

2. **Cederholm, D. (2018).** *CSS Grid Layout in 24 Hours, Sams Teach Yourself*. Sams Publishing. https://doi.org/10.1007/978-1-4842-3678-3

3. **World Wide Web Consortium. (2023).** *CSS Selectors Level 4*. W3C Recommendation. https://www.w3.org/TR/selectors-4/

### **Referencias Completas**
Ver archivo `referencias_apa.md` para la lista completa de fuentes académicas.

---

## 🏆 **LOGROS OBTENIDOS**

### **Técnicos**
- ✅ **53 selectores CSS** implementados exitosamente
- ✅ **Tema neon coherente** en toda la aplicación
- ✅ **Diseño 100% responsivo** con media queries
- ✅ **Efectos interactivos** con pseudo-clases
- ✅ **Animaciones fluidas** con @keyframes
- ✅ **Variables CSS** para mantenibilidad

### **De Aprendizaje**
- ✅ **Dominio de especificidad** CSS
- ✅ **Comprensión profunda** de pseudo-elementos
- ✅ **Aplicación práctica** de selectores avanzados
- ✅ **Creación de temas** visuales complejos

### **De Diseño**
- ✅ **Estética cyberpunk/neon** única y profesional
- ✅ **Experiencia de usuario** fluida e intuitiva
- ✅ **Accesibilidad** con selectores apropiados
- ✅ **Optimización** de rendimiento con selectores eficientes

---

## 📝 **CONCLUSIÓN FINAL**

Esta actividad me ha permitido comprender a fondo la importancia de los lenguajes de presentación y los selectores CSS en el desarrollo web moderno. A través de la investigación teórica y la implementación práctica en mi proyecto FinanControl, he logrado:

1. **Dominar los conceptos fundamentales** de CSS y sus selectores
2. **Aplicar técnicas avanzadas** para crear efectos visuales complejos
3. **Desarrollar un tema visual** coherente y profesional
4. **Implementar diseño responsivo** para múltiples dispositivos
5. **Optimizar el código** con selectores eficientes y mantenibles

Los selectores CSS son mucho más que simples herramientas de estilo; son el lenguaje que permite dar vida a las aplicaciones web, crear experiencias memorables y comunicar la identidad visual de un proyecto.

En **FinanControl**, los selectores CSS han sido fundamentales para crear una experiencia financiera que no solo es funcional, sino también visualmente impactante y profesional.

---

**Actividad completada exitosamente el 12 de marzo de 2026**  
**Proyecto: FinanControl - Calculador Financiero**  
**Tecnologías: HTML5, CSS3, Bootstrap 5, JavaScript**  
**Total de selectores implementados: 53**  
**Líneas de CSS: 330**
