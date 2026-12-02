export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Global Hitss (T&T Group)',
    period: 'Sep 2025 – Present',
    location: 'Guayaquil, Ecuador',
    highlights: [
      'Designed critical modules for a customs management platform covering import/export workflows, invoicing, inspections, evidence, and document management.',
      'Led legacy-code migration initiatives to modern architectures while maintaining operational continuity and zero downtime.',
      'Developed deploy-doc, a Go CLI that automates deployment documentation from Jira and Git and was adopted by the development team.',
    ],
    highlights_es: [
      'Diseñé módulos críticos de una plataforma de gestión aduanera: flujos de importación y exportación, facturación, inspecciones, evidencias y gestión documental.',
      'Lideré la migración de código legado a arquitecturas modernas, manteniendo la continuidad operativa y sin tiempo de inactividad.',
      'Desarrollé deploy-doc, un CLI en Go que automatiza la documentación de despliegues a partir de Jira y Git, adoptado por el equipo de desarrollo.',
    ],
  },
  {
    role: 'ERP Project Engineer',
    company: 'Code Plus',
    period: 'Apr 2023 – Sep 2025',
    location: 'Guayaquil, Ecuador',
    highlights: [
      'Led backend development of a multitenant SaaS ERP for electronic invoicing, point-of-sale modules, and commission calculations.',
      'Designed asynchronous processing for XML transmission and reception, removing bottlenecks during high-volume periods.',
      'Integrated production workflows with Ecuador’s SRI and applied I/O reduction, task parallelization, and graph algorithms to improve throughput.',
    ],
    highlights_es: [
      'Lideré el desarrollo backend de un ERP SaaS multitenant para facturación electrónica, punto de venta y cálculo de comisiones.',
      'Diseñé el procesamiento asíncrono de envío y recepción de XML, eliminando cuellos de botella en periodos de alto volumen.',
      'Integré los flujos productivos con el SRI de Ecuador y apliqué reducción de I/O, paralelización de tareas y algoritmos de grafos para mejorar el rendimiento.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'SpearHead',
    period: 'Aug 2022 – Aug 2023',
    location: 'Guayaquil, Ecuador',
    highlights: [
      'Designed the core architecture of a scalable e-commerce platform with Java, Spring Boot, and Spring Cloud.',
      'Built high-performance REST APIs and integrated real-time notifications, payment gateways, and point-of-sale systems.',
      'Worked across database design, backend business logic, and frontend components to reduce time to market.',
    ],
    highlights_es: [
      'Diseñé la arquitectura central de una plataforma de e-commerce escalable con Java, Spring Boot y Spring Cloud.',
      'Construí APIs REST de alto rendimiento e integré notificaciones en tiempo real, pasarelas de pago y sistemas de punto de venta.',
      'Trabajé en diseño de base de datos, lógica de negocio backend y componentes frontend para reducir el time to market.',
    ],
  },
] as const;
