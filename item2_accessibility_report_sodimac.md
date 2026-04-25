# Informe de Auditoría de Accesibilidad - Sodimac Chile

**Sitio Web:** [Sodimac.cl](https://www.sodimac.cl/sodimac-cl)
**Herramienta de Auditoría:** Lighthouse / Inspección Manual

---

## 1. Análisis de Arquitectura
El sitio web de Sodimac utiliza una **Arquitectura Multipágina (MPA)**.

**Justificación:**
Al navegar por las categorías principales (como "Muebles", "Herramientas" o "Constructor"), el navegador realiza una petición al servidor y carga un nuevo documento HTML completo. Aunque implementa componentes dinámicos con React para mejorar la interactividad, la estructura base es MPA para optimizar el SEO de sus miles de productos y permitir que cada página sea indexable de forma independiente por motores de búsqueda.

![Vista General de la Portada de Sodimac](assets/homepage.png)
*Figura 1: Captura de pantalla de la página de inicio analizada.*

---

## 2. Documentación de Fallos de Accesibilidad

### Fallo A: Texto Alternativo Insuficiente en Banners
*   **Descripción:** Los banners promocionales de la portada (ej. el banner de "COMPROMISO SODIMAC") contienen información crítica sobre precios y productos directamente "dibujada" en la imagen. Al carecer de un atributo `alt` descriptivo, un usuario con ceguera total no sabría que hay una promoción de "precios congelados".
*   **Propuesta de Solución:** Agregar el atributo `alt` con el texto descriptivo completo.
*   **Código Técnico:**
    ```html
    <!-- Incorrecto -->
    <img src="banner_compromiso.jpg" alt="Compromiso Sodimac">

    <!-- Correcto -->
    <img src="banner_compromiso.jpg" alt="Compromiso Sodimac: Congelamos los precios de más de 2.000 productos. Descubre aquí todos los productos con precio congelado.">
    ```

### Fallo B: Contraste de Color en el Banner de Cookies
*   **Descripción:** El texto informativo sobre el uso de cookies en la parte inferior utiliza un color gris medio sobre un fondo gris muy claro. La relación de contraste es inferior a 4.5:1, lo que dificulta la lectura para personas con baja visión o daltonismo.
*   **Propuesta de Solución:** Cambiar el color del texto a uno más oscuro (ej. Negro o Gris Carbón) para cumplir con la norma WCAG AA.
*   **Código Técnico:**
    ```css
    /* Estilo corregido para el banner de cookies */
    .cookie-banner-text {
        color: #222222 !important; /* Aumenta el contraste sobre el fondo claro */
    }
    ```

![Análisis de Fallos en Sodimac](assets/issues.png)
*Figura 2: Se identifica el banner inferior con bajo contraste y el banner promocional principal.*

---

## 3. Conclusión
Sodimac presenta una estructura sólida, pero requiere mejoras en la capa de **Accesibilidad Semántica** para asegurar que la información promocional sea accesible para todos los usuarios, independientemente de sus capacidades visuales.
