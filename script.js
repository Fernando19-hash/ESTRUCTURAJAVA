// script.js - Funciones JavaScript para Protocolo de Observación

// BASE DE DATOS DE LA OBSERVACIÓN
const observacionGimnasio = {
    aspectosPositivos: [
        "Comunicación natural y afectiva entre estudiantes",
        "Unidad y armonía en el ambiente",
        "Colaboración y trabajo en equipo evidente",
        "Acompañamiento de profesores en deportes específicos",
        "Espacio libre de conflictos",
        "Compañerismo ejemplar",
        "Alto nivel de concentración y disciplina",
        "Interés genuino en las actividades"
    ],
    problemas: [
        "Infraestructura insuficiente (espacio pequeño)",
        "Temperatura elevada que afecta el rendimiento",
        "Equipos deportivos en estado de deterioro",
        "Límite de tiempo de una hora por persona",
        "Ventilación insuficiente"
    ],
    sugerencias: [
        { texto: "Ampliar la infraestructura", urgencia: 5, impacto: 5, costo: 5 },
        { texto: "Mejorar ventilación y temperatura", urgencia: 5, impacto: 4, costo: 3 },
        { texto: "Mantenimiento de equipos deportivos", urgencia: 4, impacto: 4, costo: 2 },
        { texto: "Horarios más flexibles", urgencia: 3, impacto: 3, costo: 1 }
    ]
};

// FUNCIÓN 1: ANÁLISIS SECUENCIAL DE INTERACCIONES
function analizarInteracciones() {
    let resultado = "<h3>📊 Análisis Secuencial de Interacciones</h3>";
    
    // PASO 1: Observar comunicación
    resultado += "<div class='item positivo'><strong>Paso 1 - Comunicación:</strong><br>";
    resultado += "✅ La comunicación es natural y afectiva. El espacio funciona como pasatiempo beneficioso.</div>";
    
    // PASO 2: Identificar colaboración
    resultado += "<div class='item positivo'><strong>Paso 2 - Colaboración:</strong><br>";
    resultado += "✅ Se identifica unidad y armonía. Los estudiantes van en grupo y se ayudan mutuamente.</div>";
    
    // PASO 3: Analizar interacciones docente-estudiante
    resultado += "<div class='item positivo'><strong>Paso 3 - Interacción Docente-Estudiante:</strong><br>";
    resultado += "✅ Los profesores acompañan actividades complementarias (fútbol, boxeo, natación) guiando ejercicios específicos.</div>";
    
    // PASO 4: Detectar conflictos
    resultado += "<div class='item positivo'><strong>Paso 4 - Análisis de Conflictos:</strong><br>";
    resultado += "✅ Espacio libre de conflictos. Es un sitio ejemplar de armonía, unidad y compañerismo.</div>";
    
    resultado += "<p style='margin-top: 15px;'><strong>Conclusión:</strong> Las interacciones sociales son altamente positivas, favoreciendo un ambiente educativo integral.</p>";
    
    document.getElementById('resultInteracciones').innerHTML = resultado;
}

// FUNCIÓN 2: EVALUACIÓN CONDICIONAL DEL ESPACIO
function evaluarEspacio() {
    const tamano = document.getElementById('tamanoEspacio').value;
    const ambiente = document.getElementById('condicionesAmbientales').value;
    const equipos = document.getElementById('estadoEquipos').value;
    const convivencia = document.getElementById('convivencia').value;
    
    // Validación de campos
    if (!tamano || !ambiente || !equipos || !convivencia) {
        document.getElementById('resultEvaluacion').innerHTML = 
            '<p style="color: red;">⚠️ Complete todos los campos</p>';
        return;
    }
    
    let diagnostico = "<h3>🔍 Diagnóstico del Espacio</h3>";
    let nivelPrioridad = 0;
    let recomendaciones = [];
    
    // ESTRUCTURA CONDICIONAL: Evaluar tamaño
    if (tamano === "insuficiente") {
        diagnostico += "<div class='item problema'><strong>⚠️ PROBLEMA CRÍTICO:</strong> Espacio insuficiente para la demanda de usuarios.</div>";
        recomendaciones.push("Ampliar infraestructura urgentemente");
        nivelPrioridad += 3;
    } else if (tamano === "limitado") {
        diagnostico += "<div class='item problema'><strong>⚠️ Limitación:</strong> El espacio es funcional pero limitado.</div>";
        recomendaciones.push("Considerar ampliación a mediano plazo");
        nivelPrioridad += 2;
    } else {
        diagnostico += "<div class='item positivo'><strong>✅ Adecuado:</strong> El espacio cumple con las necesidades actuales.</div>";
    }
    
    // ESTRUCTURA CONDICIONAL: Evaluar condiciones ambientales
    if (ambiente === "deficientes") {
        diagnostico += "<div class='item problema'><strong>⚠️ PROBLEMA CRÍTICO:</strong> Condiciones ambientales deficientes afectan el rendimiento.</div>";
        recomendaciones.push("Mejorar ventilación y controlar temperatura");
        nivelPrioridad += 3;
    } else if (ambiente === "regulares") {
        diagnostico += "<div class='item problema'><strong>⚠️ Atención necesaria:</strong> Temperatura elevada afecta la actividad física.</div>";
        recomendaciones.push("Instalar sistemas de ventilación adicionales");
        nivelPrioridad += 2;
    } else {
        diagnostico += "<div class='item positivo'><strong>✅ Óptimas:</strong> Condiciones ambientales favorables.</div>";
    }
    
    // ESTRUCTURA CONDICIONAL: Evaluar estado de equipos
    if (equipos === "deteriorado") {
        diagnostico += "<div class='item problema'><strong>⚠️ Problema de seguridad:</strong> Equipos en mal estado representan riesgo.</div>";
        recomendaciones.push("Realizar mantenimiento y reemplazo de equipos");
        nivelPrioridad += 2;
    } else if (equipos === "bueno") {
        diagnostico += "<div class='item positivo'><strong>✅ Estado aceptable:</strong> Equipos funcionales con mantenimiento regular.</div>";
    } else {
        diagnostico += "<div class='item positivo'><strong>✅ Excelente:</strong> Equipos en óptimas condiciones.</div>";
    }
    
    // ESTRUCTURA CONDICIONAL: Evaluar convivencia
    if (convivencia === "excelente") {
        diagnostico += "<div class='item positivo'><strong>✅ FORTALEZA:</strong> Excelente ambiente de convivencia sin conflictos.</div>";
    } else if (convivencia === "buena") {
        diagnostico += "<div class='item'><strong>👍 Buena convivencia:</strong> Ambiente positivo con conflictos menores ocasionales.</div>";
    } else {
        diagnostico += "<div class='item problema'><strong>⚠️ Atención:</strong> Se requiere intervención para mejorar la convivencia.</div>";
        recomendaciones.push("Implementar programas de resolución de conflictos");
        nivelPrioridad += 2;
    }
    
    // Conclusión basada en nivel de prioridad
    diagnostico += "<hr><h4>📋 Conclusión del Diagnóstico:</h4>";
    
    if (nivelPrioridad >= 6) {
        diagnostico += "<p><span class='badge badge-critico'>PRIORIDAD ALTA</span> Requiere intervención inmediata para garantizar condiciones adecuadas.</p>";
    } else if (nivelPrioridad >= 3) {
        diagnostico += "<p><span class='badge badge-problema'>PRIORIDAD MEDIA</span> Necesita mejoras significativas a corto plazo.</p>";
    } else {
        diagnostico += "<p><span class='badge badge-positivo'>CONDICIONES ACEPTABLES</span> Mantener y mejorar progresivamente.</p>";
    }
    
    // Mostrar recomendaciones si existen
    if (recomendaciones.length > 0) {
        diagnostico += "<h4>💡 Recomendaciones específicas:</h4><ul>";
        recomendaciones.forEach(rec => {
            diagnostico += `<li>${rec}</li>`;
        });
        diagnostico += "</ul>";
    }
    
    document.getElementById('resultEvaluacion').innerHTML = diagnostico;
}

// FUNCIÓN 3: ITERACIÓN DE CRITERIOS DE OBSERVACIÓN
function generarAnalisisCriterios() {
    const numCriterios = parseInt(document.getElementById('numCriterios').value);
    
    if (isNaN(numCriterios) || numCriterios < 1) {
        document.getElementById('resultIteracion').innerHTML = 
            '<p style="color: red;">⚠️ Ingrese un número válido</p>';
        return;
    }
    
    // Array de criterios del protocolo
    const criterios = [
        "Interacciones sociales",
        "Uso del espacio y dinámica",
        "Factores ambientales y físicos",
        "Comportamientos observados",
        "Mantenimiento del lugar",
        "Accesibilidad",
        "Actividades realizadas",
        "Nivel de concentración",
        "Disciplina de usuarios",
        "Gestión del tiempo"
    ];
    
    let resultado = "<h3>🔄 Análisis Iterativo de Criterios</h3>";
    resultado += "<table><tr><th>No.</th><th>Criterio</th><th>Estado</th></tr>";
    
    // ESTRUCTURA ITERATIVA (for) - Procesar cada criterio
    for (let i = 0; i < Math.min(numCriterios, criterios.length); i++) {
        const estado = i < 4 ? "✅ Evaluado positivamente" : 
                      i < 7 ? "⚠️ Requiere atención" : 
                      "✅ Evaluado";
        resultado += `<tr><td>${i + 1}</td><td>${criterios[i]}</td><td>${estado}</td></tr>`;
    }
    
    resultado += "</table>";
    resultado += `<p><strong>Total de criterios analizados:</strong> ${Math.min(numCriterios, criterios.length)} de ${criterios.length} disponibles</p>`;
    resultado += "<p><em>Este análisis iterativo garantiza que ningún criterio del protocolo sea omitido en la evaluación.</em></p>";
    
    document.getElementById('resultIteracion').innerHTML = resultado;
}

// FUNCIÓN 4: ANÁLISIS DE HALLAZGOS CON ARRAYS
function analizarHallazgos() {
    let resultado = "<h3>📊 Clasificación de Hallazgos</h3>";
    
    // OPERACIONES CON ARRAYS
    const positivos = observacionGimnasio.aspectosPositivos;
    const problemas = observacionGimnasio.problemas;
    
    // Mostrar aspectos positivos
    resultado += `<h4 style="color: #4caf50;">✅ Aspectos Positivos (${positivos.length})</h4>`;
    
    // Método forEach() para recorrer el array
    positivos.forEach((aspecto, index) => {
        resultado += `<div class='item positivo'>${index + 1}. ${aspecto}</div>`;
    });
    
    // Mostrar problemas identificados
    resultado += `<h4 style="color: #ff9800; margin-top: 20px;">⚠️ Problemas Identificados (${problemas.length})</h4>`;
    
    // Método forEach() para recorrer el array
    problemas.forEach((problema, index) => {
        resultado += `<div class='item problema'>${index + 1}. ${problema}</div>`;
    });
    
    // Cálculo de proporciones
    const total = positivos.length + problemas.length;
    const porcentajePositivo = ((positivos.length / total) * 100).toFixed(1);
    const porcentajeProblemas = ((problemas.length / total) * 100).toFixed(1);
    
    resultado += `<hr><h4>📈 Análisis Cuantitativo:</h4>`;
    resultado += `<p><strong>Total de hallazgos:</strong> ${total}</p>`;
    resultado += `<p><strong>Aspectos positivos:</strong> ${porcentajePositivo}%</p>`;
    resultado += `<p><strong>Problemas:</strong> ${porcentajeProblemas}%</p>`;
    resultado += `<p><em>El ${porcentajePositivo}% de los hallazgos son positivos, lo que indica un ambiente favorable a pesar de las limitaciones estructurales identificadas.</em></p>`;
    
    document.getElementById('resultArrays').innerHTML = resultado;
}

// FUNCIÓN 5: BÚSQUEDA DE ASPECTOS ESPECÍFICOS
function buscarAspecto() {
    const termino = document.getElementById('busqueda').value.toLowerCase().trim();
    
    if (!termino) {
        document.getElementById('resultBusqueda').innerHTML = 
            '<p style="color: red;">⚠️ Ingrese un término de búsqueda</p>';
        return;
    }
    
    // ALGORITMO DE BÚSQUEDA SECUENCIAL
    // Combinar todos los arrays en uno solo
    const todasObservaciones = [
        ...observacionGimnasio.aspectosPositivos,
        ...observacionGimnasio.problemas
    ];
    
    let encontrados = [];
    let iteraciones = 0;
    
    // Búsqueda secuencial elemento por elemento
    for (let i = 0; i < todasObservaciones.length; i++) {
        iteraciones++;
        if (todasObservaciones[i].toLowerCase().includes(termino)) {
            encontrados.push(todasObservaciones[i]);
        }
    }
    
    let resultado = `<h3>🔍 Resultados de Búsqueda: "${termino}"</h3>`;
    
    if (encontrados.length > 0) {
        resultado += `<p><strong>Se encontraron ${encontrados.length} coincidencia(s):</strong></p>`;
        encontrados.forEach((item, index) => {
            resultado += `<div class='item'>${index + 1}. ${item}</div>`;
        });
        resultado += `<p style="margin-top: 15px;"><strong>Análisis:</strong> El término buscado aparece en ${encontrados.length} de ${todasObservaciones.length} observaciones registradas.</p>`;
    } else {
        resultado += `<p style="color: #ff9800;">❌ No se encontraron coincidencias para "${termino}"</p>`;
        resultado += `<p>Sugerencia: Intente con términos como: colaboración, temperatura, equipos, convivencia, espacio, estudiantes</p>`;
    }
    
    resultado += `<p style="margin-top: 15px; font-size: 0.9em; color: #666;"><em>Iteraciones realizadas: ${iteraciones}</em></p>`;
    
    document.getElementById('resultBusqueda').innerHTML = resultado;
}

// FUNCIÓN 6: ORDENAMIENTO DE SUGERENCIAS DE MEJORA
function ordenarSugerencias() {
    const criterio = document.getElementById('criterioOrden').value;
    
    // COPIAR ARRAY para no modificar el original
    let sugerencias = [...observacionGimnasio.sugerencias];
    
    // ALGORITMO DE ORDENAMIENTO según criterio seleccionado
    if (criterio === "urgencia") {
        // Ordenar por urgencia (mayor a menor)
        sugerencias.sort((a, b) => b.urgencia - a.urgencia);
    } else if (criterio === "impacto") {
        // Ordenar por impacto (mayor a menor)
        sugerencias.sort((a, b) => b.impacto - a.impacto);
    } else if (criterio === "costo") {
        // Ordenar por costo (menor a mayor)
        sugerencias.sort((a, b) => a.costo - b.costo);
    }
    
    let resultado = `<h3>📈 Sugerencias Ordenadas por ${criterio.charAt(0).toUpperCase() + criterio.slice(1)}</h3>`;
    resultado += "<table>";
    resultado += "<tr><th>Prioridad</th><th>Sugerencia</th><th>Urgencia</th><th>Impacto</th><th>Costo</th></tr>";
    
    // Mostrar sugerencias ordenadas
    sugerencias.forEach((sug, index) => {
        resultado += `
            <tr>
                <td><strong>${index + 1}°</strong></td>
                <td>${sug.texto}</td>
                <td>${'⭐'.repeat(sug.urgencia)} (${sug.urgencia}/5)</td>
                <td>${'⭐'.repeat(sug.impacto)} (${sug.impacto}/5)</td>
                <td>${'💰'.repeat(sug.costo)} (${sug.costo}/5)</td>
            </tr>
        `;
    });
    
    resultado += "</table>";
    
    // Agregar explicación según criterio
    if (criterio === "urgencia") {
        resultado += "<p style='margin-top: 15px;'><em>Las sugerencias están ordenadas de más urgente a menos urgente, permitiendo priorizar las intervenciones inmediatas.</em></p>";
    } else if (criterio === "impacto") {
        resultado += "<p style='margin-top: 15px;'><em>Las sugerencias están ordenadas por su impacto potencial, priorizando aquellas que generarán mayor beneficio.</em></p>";
    } else {
        resultado += "<p style='margin-top: 15px;'><em>Las sugerencias están ordenadas de menor a mayor costo, facilitando la planificación presupuestal.</em></p>";
    }
    
    document.getElementById('resultOrden').innerHTML = resultado;
}

// Mensaje de consola para verificar carga del script
console.log('Script cargado correctamente ✅');
console.log('Protocolo de Observación - Sistema de Análisis del Contexto Educativo');