-- Spanish versions of the texts shown on the site (ES/EN selector).
-- Empty values fall back to the English column, so this is safe to run at any time.

alter table public.site_profile
  add column if not exists headline_es text not null default '',
  add column if not exists availability_text_es text not null default '';

alter table public.experiences
  add column if not exists role_es text not null default '',
  add column if not exists highlights_es text[] not null default '{}';

-- Translate the availability text only if it is still the default one.
update public.site_profile
set availability_text_es = 'Disponible para trabajar'
where availability_text_es = '' and availability_text = 'Available for work';

-- Spanish highlights for the experiences seeded by 003, only where none were written yet.
update public.experiences
set highlights_es = array[
  'Diseñé módulos críticos de una plataforma de gestión aduanera: flujos de importación y exportación, facturación, inspecciones, evidencias y gestión documental.',
  'Lideré la migración de código legado a arquitecturas modernas, manteniendo la continuidad operativa y sin tiempo de inactividad.',
  'Desarrollé deploy-doc, un CLI en Go que automatiza la documentación de despliegues a partir de Jira y Git, adoptado por el equipo de desarrollo.'
]
where role = 'Senior Software Engineer' and company = 'Global Hitss (T&T Group)'
  and cardinality(highlights_es) = 0;

update public.experiences
set highlights_es = array[
  'Lideré el desarrollo backend de un ERP SaaS multitenant para facturación electrónica, punto de venta y cálculo de comisiones.',
  'Diseñé el procesamiento asíncrono de envío y recepción de XML, eliminando cuellos de botella en periodos de alto volumen.',
  'Integré los flujos productivos con el SRI de Ecuador y apliqué reducción de I/O, paralelización de tareas y algoritmos de grafos para mejorar el rendimiento.'
]
where role = 'ERP Project Engineer' and company = 'Code Plus'
  and cardinality(highlights_es) = 0;

update public.experiences
set highlights_es = array[
  'Diseñé la arquitectura central de una plataforma de e-commerce escalable con Java, Spring Boot y Spring Cloud.',
  'Construí APIs REST de alto rendimiento e integré notificaciones en tiempo real, pasarelas de pago y sistemas de punto de venta.',
  'Trabajé en diseño de base de datos, lógica de negocio backend y componentes frontend para reducir el time to market.'
]
where role = 'Full-Stack Developer' and company = 'SpearHead'
  and cardinality(highlights_es) = 0;
