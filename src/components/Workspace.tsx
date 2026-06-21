import React, { useState } from 'react';

interface Deliverable {
  name: string;
  phase: 'PM' | 'SI';
  status: 'completado' | 'en_progreso' | 'pendiente';
  completion: number;
  docName: string;
  docDetails: string;
}

export default function Workspace() {
  const [selectedDoc, setSelectedDoc] = useState<Deliverable | null>(null);
  const [buildSimulated, setBuildSimulated] = useState(false);
  const [progressVal, setProgressVal] = useState(76);

  const deliverables: Deliverable[] = [
    {
      name: 'Plan de Proyecto e Identificación de Riesgos',
      phase: 'PM',
      status: 'completado',
      completion: 100,
      docName: 'PM.1_Plan_Proyecto_v1.2.pdf',
      docDetails: 'Contiene el alcance consensuado, el cronograma en hitos, el análisis de riesgos técnicos y los canales de comunicación aprobados para el proyecto.'
    },
    {
      name: 'Especificación de Requisitos de Software (SRS)',
      phase: 'SI',
      status: 'completado',
      completion: 100,
      docName: 'SI.2_Especificacion_Requisitos_Firmada.pdf',
      docDetails: 'Define la totalidad de historias de usuario, diagramas de flujo de procesos y maquetas de interfaz (wireframes) aprobadas por su comité técnico.'
    },
    {
      name: 'Documento de Diseño Arquitectónico (SDD)',
      phase: 'SI',
      status: 'completado',
      completion: 100,
      docName: 'SI.3_Diseno_Arquitectura_Software.pdf',
      docDetails: 'Especifica la arquitectura del sistema (Clean Architecture), modelo de base de datos relacional y APIs que se integrarán en la aplicación.'
    },
    {
      name: 'Construcción de Software (Código y Test Unitarios)',
      phase: 'SI',
      status: 'en_progreso',
      completion: 85,
      docName: 'Repositorio: src/main/... (Ver en GitHub/GitLab)',
      docDetails: 'Fase de desarrollo de componentes Backend y Frontend. Incluye cobertura de pruebas unitarias al 90%. Avance del sprint actual: 85%.'
    },
    {
      name: 'Integración y Pruebas del Sistema (QA)',
      phase: 'SI',
      status: 'pendiente',
      completion: 0,
      docName: 'SI.5_Plan_y_Reporte_Pruebas.pdf',
      docDetails: 'Validación en entorno de Staging. Contiene las pruebas de estrés, seguridad OWASP y aceptación funcional previas al pase a producción.'
    }
  ];

  const handleSimulateBuild = () => {
    setBuildSimulated(true);
    setTimeout(() => {
      setProgressVal(82);
    }, 1500);
  };

  return (
    <section id="workspace" className="py-24 bg-slate-900 text-white relative tech-grid-bg overflow-hidden scroll-mt-16">
      {/* Luz de fondo tecnológica */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl -z-10 transform -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/80">
            Transparencia Total
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mt-4 mb-4">
            Control Total de tu Proyecto
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Accede a tu Workspace exclusivo y monitorea en tiempo real el avance de tu software. Sin correos perdidos, sin reportes confusos. Todo el proceso a un clic de distancia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Columna Izquierda: Información de Valor */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-slate-200">
              ¿Por qué usar nuestro Workspace?
            </h3>
            
            <p className="text-slate-400 leading-relaxed text-sm">
              En el desarrollo de software tradicional, la falta de visibilidad genera desconfianza. Nuestro portal rompe esa barrera dándote visibilidad completa sobre los entregables clave y el estado del código.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-200 text-sm">Auditoría en Tiempo Real</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Cada fase cuenta con evidencias técnicas que usted puede descargar al instante.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-200 text-sm">Control de Presupuesto e Hitos</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Visualice cómo se consume el esfuerzo del proyecto respecto al plan de trabajo.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-200 text-sm">Despliegue y Pruebas Automatizadas</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Vea el reporte de pruebas unitarias y de integración de cada subida del sistema.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Columna Derecha: El Simulador Interactivo */}
          <div id="workspace-demo" className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              <div>
                <h4 className="font-bold text-sm text-slate-100">Workspace del Proyecto</h4>
                <p className="text-[11px] text-slate-500">ID del Proyecto: PROJ-29110-B2B</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[11px] font-semibold text-green-400 uppercase">En Sincronía</span>
              </div>
            </div>

            {/* Barra de Progreso General */}
            <div className="my-6">
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-400">Progreso del Aseguramiento de Calidad:</span>
                <span className="text-cyan-400">{progressVal}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${progressVal}%` }}
                ></div>
              </div>
            </div>

            {/* Entregables / Checklist */}
            <div className="space-y-4">
              {deliverables.map((item) => (
                <div 
                  key={item.name}
                  onClick={() => setSelectedDoc(item)}
                  className="p-3.5 bg-slate-900/80 hover:bg-slate-900 rounded-xl border border-slate-800/60 hover:border-slate-700 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    {item.status === 'completado' ? (
                      <div className="w-5 h-5 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    ) : item.status === 'en_progreso' ? (
                      <div className="w-5 h-5 rounded-full bg-yellow-500/10 text-yellow-400 flex items-center justify-center flex-shrink-0 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-slate-800 text-slate-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px]">•</span>
                      </div>
                    )}
                    <div className="text-left">
                      <span className="text-xs font-bold text-slate-200 group-hover:text-blue-400 transition-colors line-clamp-1">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                        Proceso: {item.phase}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-300 transition-colors">
                      Ver Evidencia
                    </span>
                    <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Simulador de Pruebas / Acción */}
            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-slate-500 text-center sm:text-left">
                Haz clic para simular la ejecución de una nueva versión del software.
              </span>
              <button
                onClick={handleSimulateBuild}
                disabled={buildSimulated}
                className={`w-full sm:w-auto px-4 py-2 text-xs font-semibold rounded-lg shadow transition-all duration-200 ${
                  buildSimulated 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg hover:shadow-blue-500/10'
                }`}
              >
                {buildSimulated ? '✓ Versión Validada (ISO 29110)' : 'Simular Nueva Versión'}
              </button>
            </div>

            {/* Modal de Documentación Integrado */}
            {selectedDoc && (
              <div className="absolute inset-0 bg-slate-950/95 rounded-2xl p-6 flex flex-col justify-between z-30 animate-fade-in border border-slate-700">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 rounded-full font-bold text-[10px] uppercase">
                      Evidencia de la Norma ISO/IEC 29110
                    </span>
                    <button 
                      onClick={() => setSelectedDoc(null)}
                      className="text-slate-400 hover:text-white text-xs font-bold"
                    >
                      Cerrar ×
                    </button>
                  </div>
                  
                  <h4 className="text-lg font-bold text-slate-100">{selectedDoc.name}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{selectedDoc.docDetails}</p>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2">
                    <div className="text-[10px] text-slate-500">ARCHIVO GENERADO EN WORKSPACE:</div>
                    <div className="flex items-center gap-2 text-xs text-slate-200 font-mono">
                      <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      {selectedDoc.docName}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-between gap-4">
                  <button 
                    onClick={() => setSelectedDoc(null)}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg transition-colors text-center"
                  >
                    Regresar al Workspace
                  </button>
                  <button 
                    onClick={() => alert(`Simulando descarga de ${selectedDoc.docName}...`)}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-xs font-semibold rounded-lg transition-colors text-center"
                  >
                    Descargar Evidencia
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
