import React, { useState } from 'react';

interface ProcessStep {
  title: string;
  shortDesc: string;
  details: string;
  inputs: string[];
  outputs: string[];
  roles: string[];
}

interface ProcessGroup {
  id: 'pm' | 'si';
  title: string;
  short: string;
  description: string;
  steps: ProcessStep[];
}

export default function Methodology() {
  const [activeGroup, setActiveGroup] = useState<'pm' | 'si'>('pm');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const processes: Record<'pm' | 'si', ProcessGroup> = {
    pm: {
      id: 'pm',
      title: 'Gestión Transparente',
      short: 'Tiempos y costos bajo control absoluto.',
      description: 'El proceso de Gestión de Proyectos planifica y controla el proyecto de forma sistemática y transparente para el cliente.',
      steps: [
        {
          title: 'Planificación',
          shortDesc: 'Planificación detallada del proyecto.',
          details: 'Se definen el alcance, costos, cronograma, riesgos y recursos necesarios. Se alinea el plan del proyecto con las expectativas del cliente.',
          inputs: ['Declaración de Trabajo', 'Contrato del Cliente'],
          outputs: ['Plan de Proyecto', 'Registro de Riesgos', 'Estructura de Desglose de Trabajo (WBS)'],
          roles: ['Gestor de Proyecto (PM)', 'Cliente']
        },
        {
          title: 'Ejecución',
          shortDesc: 'Desarrollo de las actividades planificadas.',
          details: 'El equipo de implementación trabaja en las tareas planificadas. Se realizan reuniones periódicas y se monitorea el avance del equipo.',
          inputs: ['Plan de Proyecto', 'Asignación de Recursos'],
          outputs: ['Registro de Esfuerzo', 'Informes de Avance', 'Entregables Parciales'],
          roles: ['Gestor de Proyecto', 'Equipo de Implementación']
        },
        {
          title: 'Evaluación y Control',
          shortDesc: 'Seguimiento del desempeño del proyecto.',
          details: 'Se evalúa el progreso real contra el plan original. Se identifican desviaciones, se gestionan cambios y se reportan informes de estado.',
          inputs: ['Informes de Avance', 'Métricas de Calidad'],
          outputs: ['Acciones Correctivas', 'Registro de Cambios Aprobado', 'Reporte de Progreso del Cliente'],
          roles: ['Gestor de Proyecto', 'Cliente']
        },
        {
          title: 'Cierre',
          shortDesc: 'Formalización del término del proyecto.',
          details: 'Se entregan los productos de software finales, se obtiene la aceptación formal del cliente y se documentan las lecciones aprendidas.',
          inputs: ['Software Aceptado', 'Actas de Hitos'],
          outputs: ['Acta de Aceptación del Proyecto', 'Documento de Lecciones Aprendidas', 'Cierre del Proyecto'],
          roles: ['Gestor de Proyecto', 'Cliente']
        }
      ]
    },
    si: {
      id: 'si',
      title: 'Ingeniería de Precisión',
      short: 'Código probado, seguro y escalable.',
      description: 'El proceso de Implementación de Software ejecuta las actividades sistemáticas para analizar, diseñar, construir, probar y entregar la solución de software.',
      steps: [
        {
          title: 'Iniciación',
          shortDesc: 'Establecimiento del entorno de ingeniería.',
          details: 'Se definen las herramientas de desarrollo, el repositorio de código, los entornos de prueba e integración, y se analizan las directrices iniciales.',
          inputs: ['Plan de Proyecto', 'Estándares de Codificación'],
          outputs: ['Entorno de Desarrollo Listo', 'Repositorio Inicializado'],
          roles: ['Líder Técnico', 'Equipo de Implementación']
        },
        {
          title: 'Análisis de Requisitos',
          shortDesc: 'Levantamiento detallado con el cliente.',
          details: 'Se recopilan, analizan y detallan los requerimientos del sistema mediante casos de uso, historias de usuario y maquetas visuales.',
          inputs: ['Declaración de Trabajo', 'Retroalimentación del Cliente'],
          outputs: ['Especificación de Requisitos de Software (SRS)', 'Historias de Usuario Aprobadas'],
          roles: ['Analista de Sistemas', 'Cliente', 'Líder Técnico']
        },
        {
          title: 'Diseño Arquitectónico',
          shortDesc: 'Definición de la arquitectura técnica.',
          details: 'Se define el diseño de base de datos, arquitectura de componentes, diagramas de clases, integraciones externas e interfaz de usuario.',
          inputs: ['Especificación de Requisitos (SRS)'],
          outputs: ['Documento de Diseño de Software (SDD)', 'Esquema de Base de Datos', 'Prototipo Técnico'],
          roles: ['Arquitecto de Software', 'Líder Técnico']
        },
        {
          title: 'Construcción',
          shortDesc: 'Desarrollo de código fuente y pruebas unitarias.',
          details: 'Implementación del backend, frontend, configuraciones de API y desarrollo de pruebas unitarias automatizadas para asegurar calidad.',
          inputs: ['Documento de Diseño (SDD)', 'Especificación de Requisitos'],
          outputs: ['Código Fuente', 'Casos de Pruebas Unitarias', 'Resultados de Pruebas Unitarias'],
          roles: ['Desarrolladores de Software']
        },
        {
          title: 'Integración y Pruebas',
          shortDesc: 'Validación del sistema completo.',
          details: 'Se integran todos los módulos desarrollados en el entorno de pruebas. Se ejecutan pruebas de sistema, integración, seguridad y rendimiento.',
          inputs: ['Código Fuente Integrado', 'Plan de Pruebas de Integración'],
          outputs: ['Informe de Pruebas de Integración', 'Software Integrado Listo'],
          roles: ['Ingeniero de QA / Testing', 'Líder Técnico']
        },
        {
          title: 'Entrega',
          shortDesc: 'Puesta en marcha del software en producción.',
          details: 'Despliegue final en la nube, capacitación a usuarios finales y entrega formal de manuales técnicos, código y credenciales.',
          inputs: ['Software Integrado', 'Documento de Aceptación de Pruebas'],
          outputs: ['Software Desplegado (Producción)', 'Manuales de Usuario y Operación', 'Acta de Entrega'],
          roles: ['Equipo de Implementación', 'Gestor de Proyecto', 'Cliente']
        }
      ]
    }
  };

  const currentGroup = processes[activeGroup];
  const currentStep = currentGroup.steps[activeStepIndex] || currentGroup.steps[0];

  const handleGroupChange = (group: 'pm' | 'si') => {
    setActiveGroup(group);
    setActiveStepIndex(0);
  };

  return (
    <section id="metodologia" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
            Garantía de Éxito
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4 mb-4">
            Nuestra Garantía: Cero Improvisación
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Nuestros procesos están respaldados por el estándar internacional NTP-ISO/IEC 29110. ¿Qué significa esto para ti? Que tu proyecto pasa por filtros estrictos de gestión y código limpio, garantizando su éxito.
          </p>
        </div>

        {/* Switcher de Procesos */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 p-1.5 rounded-xl inline-flex gap-2 border border-slate-200">
            <button
              onClick={() => handleGroupChange('pm')}
              className={`px-5 py-3 rounded-lg text-sm font-semibold transition-all ${activeGroup === 'pm'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Gestión Transparente
            </button>
            <button
              onClick={() => handleGroupChange('si')}
              className={`px-5 py-3 rounded-lg text-sm font-semibold transition-all ${activeGroup === 'si'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Ingeniería de Precisión
            </button>
          </div>
        </div>

        {/* Pipeline / Diagrama de Flujo Interactivo */}
        <div className="mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 hidden md:block z-0"></div>

          <div className="grid grid-cols-2 md:flex md:justify-between gap-4 md:gap-2 relative z-10">
            {currentGroup.steps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.title}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex flex-col items-center text-center p-4 rounded-xl transition-all duration-300 md:w-full group ${isActive
                      ? 'bg-blue-50 border-2 border-blue-500 shadow-md md:scale-105'
                      : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 md:border-transparent'
                    }`}
                >
                  {/* Círculo indicador */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-3 transition-colors duration-300 ${isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                        : 'bg-slate-200 text-slate-600 group-hover:bg-blue-500 group-hover:text-white'
                      }`}
                  >
                    {idx + 1}
                  </div>

                  <span
                    className={`text-sm font-bold block ${isActive ? 'text-blue-700' : 'text-slate-800'
                      }`}
                  >
                    {step.title}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1 line-clamp-1 hidden md:block">
                    {step.shortDesc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalle del Proceso Seleccionado */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 border border-slate-800 shadow-2xl transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Columna Texto */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded bg-blue-500/10 text-blue-400 font-semibold text-xs uppercase tracking-wider">
                  Etapa {activeStepIndex + 1}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400 text-xs font-mono">{currentGroup.title}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                {currentStep.title}
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {currentStep.details}
              </p>

              {/* Roles Involucrados */}
              <div className="pt-4 border-t border-slate-800">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Roles Responsables
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentStep.roles.map((role) => (
                    <span key={role} className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Columna Entregables (Trazabilidad ISO 29110) */}
            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-xl border border-slate-800/80 space-y-6">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-3">
                  Entradas Requeridas (Inputs)
                </span>
                <ul className="space-y-2">
                  {currentStep.inputs.map((input) => (
                    <li key={input} className="flex items-start gap-2.5 text-xs text-slate-300 leading-tight">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 flex-shrink-0"></span>
                      {input}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-xs font-bold text-green-400 uppercase tracking-wider block mb-3">
                  Entregables Normados (Outputs)
                </span>
                <ul className="space-y-2">
                  {currentStep.outputs.map((output) => (
                    <li key={output} className="flex items-start gap-2.5 text-xs text-slate-100 leading-tight font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></span>
                      {output}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
