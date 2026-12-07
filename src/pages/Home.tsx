import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { IndexList, PillLinks, ProductGrid } from '../components/blocks';
import { contactPath } from '../components/links';
import { Steps } from '../components/Steps';
import { split } from '../components/styles';
import { BreathLine, Ctas, Photo } from '../components/ui';
import { SITE } from '../config';
import { GROUPS, PRODUCTS } from '../content/catalog';
import { CLINIC_AREAS } from '../content/pages';

const FEATURED = [
  'power-breathe-medic-plus',
  'shaker-medic-plus',
  'pari-lc-sprint-sinus-year-pack',
  'mascarilla-dreamwear-nasal',
];
const TOPICS = [
  'Pediatría',
  'Vía aérea superior',
  'Bronquiectasias',
  'Musculatura respiratoria y ejercicio',
  'Cirugía',
  'Sueño y apnea',
];
const MEDICAER_LINKS = [
  { to: '/medicaer/sueno-cpap', label: 'Sueño y CPAP' },
  { to: '/medicaer/mascarillas-recambios', label: 'Mascarillas y recambios' },
  { to: '/medicaer/dispositivos', label: 'Dispositivos' },
  { to: '/medicaer/alquiler-autocpap', label: 'Alquiler AutoCPAP' },
  { to: '/medicaer/servicios', label: 'Servicios' },
  { to: '/medicaer/catalogo', label: 'Catálogo' },
];

/** Tarjeta de cada área en la cabecera de la portada. */
function AreaCard({
  area,
  logo,
  text,
  action,
  more,
}: {
  area: 'clinica' | 'medicaer';
  logo: { src: string; alt: string; height: number; className: string };
  text: ReactNode;
  action: { to: string; label: string };
  more: { to: string; label: string };
}) {
  return (
    <div
      className="flex flex-col items-start gap-3 p-[clamp(1.25rem,2.5vw,2rem)] bg-mist rounded-[28px] border-t-4 border-accent max-md:items-center max-md:gap-[0.4rem] max-md:rounded-[20px] max-md:px-4 max-md:pt-[0.7rem] max-md:pb-[0.85rem] max-md:text-center"
      data-area={area}
    >
      <h2 className="m-0 flex h-[96px] items-center max-md:h-[54px]">
        <img
          className={`w-auto max-w-full mix-blend-multiply ${logo.className}`}
          src={logo.src}
          alt={logo.alt}
          width="640"
          height={logo.height}
        />
      </h2>
      <p className="m-0 flex-1 max-md:text-[0.85rem] max-md:leading-[1.35]">{text}</p>
      <Link className="button max-md:min-h-[44px] max-md:self-stretch" to={action.to}>
        {action.label}
      </Link>
      <Link className="max-md:hidden" to={more.to}>
        {more.label}
      </Link>
    </div>
  );
}

export function Home() {
  const featured = PRODUCTS.filter((p) => FEATURED.includes(p.slug));

  return (
    <>
      <section className="pt-[clamp(1.25rem,3vw,2.25rem)] pb-[clamp(2.5rem,6vw,4.5rem)] max-md:pt-[0.9rem]">
        <div className="wrap max-md:flex max-md:flex-col">
          <h1 className="mb-[0.3em] text-[clamp(2.1rem,5.6vw,4rem)] max-md:text-[1.85rem]">
            Respirar bien lo cambia todo
          </h1>
          <p className="text-[1.1rem] text-muted max-md:order-3 max-md:mt-6">
            En Tenerife, dos áreas especializadas para acompañarte en el cuidado de tu respiración.
            En Clínica Respira Conmigo valoramos, tratamos y entrenamos de forma individualizada. En
            MedicAer Canarias te orientamos en terapia del sueño y dispositivos respiratorios.
          </p>
          <div className="grid grid-cols-[1fr_1fr] gap-5 max-md:order-2 max-md:grid-cols-[1fr] max-md:gap-[0.6rem]">
            <AreaCard
              area="clinica"
              logo={{
                src: '/img/logo-respira-conmigo.png',
                alt: 'Clínica Respira Conmigo',
                height: 315,
                className: 'max-h-full',
              }}
              text="Fisioterapia respiratoria en Tenerife para bebés, niños y adultos. Más de 20 años de experiencia profesional."
              action={{ to: contactPath('clinica'), label: 'Pedir cita' }}
              more={{ to: '/respira-conmigo', label: 'Ver la clínica y sus áreas' }}
            />
            <AreaCard
              area="medicaer"
              logo={{
                src: '/img/logo-medicaer.png',
                alt: 'MedicAer Canarias',
                height: 187,
                className: 'max-h-[70px] max-md:max-h-[42px]',
              }}
              text="Sueño, CPAP, dispositivos y soluciones respiratorias con asesoramiento."
              action={{ to: '/medicaer', label: 'Conocer MedicAer' }}
              more={{ to: '/medicaer/catalogo', label: 'Ver el catálogo' }}
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line py-[clamp(2.5rem,6vw,4rem)]">
        <div className={`wrap ${split} grid-cols-[1fr_1fr]`}>
          <div>
            <h2>Respirar es mucho más que mover aire</h2>
            <p>
              La valoración permite comprender qué ocurre, establecer objetivos y decidir qué puede
              aportar realmente la fisioterapia respiratoria.
            </p>
          </div>
          <ul
            role="list"
            className="m-0 font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.35] text-purple"
          >
            <li>Valoramos</li>
            <li className="text-[#5b5599]">Tratamos</li>
            <li className="text-[#3a6ea8]">Entrenamos</li>
            <li className="text-blue-deep">Reevaluamos</li>
          </ul>
        </div>
      </section>

      <section className="section-y" data-area="clinica">
        <div className="wrap">
          <h2>Áreas de atención</h2>
          <IndexList items={CLINIC_AREAS} />
        </div>
      </section>

      <section className="section-y bg-mist" data-area="clinica">
        <div className={`wrap ${split} grid-cols-[1fr_1fr]`}>
          <Photo
            src="/img/gimnasio-readaptacion.webp"
            alt="Gimnasio de readaptación de la clínica"
          />
          <div>
            <h2>Ejercicio adaptado y monitorizado</h2>
            <p>
              Programas individualizados y progresivos, con control de saturación, frecuencia
              cardiaca, disnea, fatiga y tolerancia al esfuerzo cuando proceda.
            </p>
            <blockquote className="mt-5 mb-6 border-l-[3px] border-accent pl-4 font-display text-[1.25rem]">
              No se trata solo de hacer ejercicio. Se trata de saber qué ejercicio necesita cada
              persona, cuánto y cómo progresarlo.
            </blockquote>
            <Link className="button button--ghost" to="/ejercicio-adaptado">
              Ver programas de ejercicio
            </Link>
          </div>
        </div>
      </section>

      <section className="section-y" data-area="clinica">
        <div className={`wrap ${split} grid-cols-[1.2fr_1fr]`}>
          <div>
            <h2>Más de 20 años dedicados a la Fisioterapia Respiratoria</h2>
            <p>
              <strong>Isabel Zaldúa Ponce</strong>, enfermera y fisioterapeuta respiratoria,
              directora de Clínica Respira Conmigo.
            </p>
            <p>
              Tutora de prácticas clínicas del Grado en Fisioterapia de la Universidad Europea de
              Canarias, con trayectoria docente previa y Beca SEPAR Solidaria 2014.
            </p>
            <Link className="button button--ghost" to="/isabel-zaldua">
              Conocer mi trayectoria
            </Link>
          </div>
          <Photo src="/img/isabel-zaldua.webp" alt="Isabel Zaldúa Ponce en la clínica" />
        </div>
      </section>

      <section className="section-y bg-mist" data-area="clinica">
        <div className="wrap">
          <h2>Una clínica pensada para cuidar la respiración</h2>
          <p>Primero valoramos. Después decidimos qué necesitamos.</p>
          <div className="mb-6 grid grid-cols-[repeat(3,1fr)] gap-4 max-md:grid-cols-[minmax(0,1fr)]">
            <Photo src="/img/sala-tratamiento.webp" alt="Sala de tratamiento individual" />
            <Photo src="/img/sala-pediatria.webp" alt="Sala adaptada para pediatría" />
            <Photo src="/img/sala-ejercicio.webp" alt="Sala de ejercicio y readaptación" />
          </div>
          <Link className="button button--ghost" to="/la-clinica">
            Conocer la clínica
          </Link>
        </div>
      </section>

      <section className="py-8" data-area="clinica">
        <div className="wrap flex flex-wrap items-baseline gap-x-10 gap-y-2 [&>h2]:m-0 [&>h2]:text-[1.35rem] [&>p]:m-0">
          <h2>Fotobiomodulación, una herramienta complementaria</h2>
          <p>
            Un recurso terapéutico que se selecciona tras la valoración, en casos concretos.{' '}
            <Link to="/fotobiomodulacion">Cuándo puede indicarse</Link>
          </p>
        </div>
      </section>

      <section className="section-y bg-mist" data-area="medicaer">
        <div className="wrap">
          <img
            className="mb-4 w-[190px] mix-blend-multiply"
            src="/img/logo-medicaer.png"
            alt="MedicAer"
            width="640"
            height="187"
            loading="lazy"
          />
          <h2>Sueño, CPAP y soluciones respiratorias</h2>
          <PillLinks items={MEDICAER_LINKS} />
          <Link className="button" to="/medicaer">
            Conocer MedicAer
          </Link>
        </div>
      </section>

      <section className="section-y" data-area="medicaer">
        <div className="wrap">
          <h2>Catálogo MedicAer</h2>
          <p>
            {PRODUCTS.length} productos en {Object.keys(GROUPS).length} categorías, para consultar.
            No vendemos en línea: te orientamos antes de elegir.
          </p>
          <ProductGrid products={featured} />
          <Ctas
            items={[
              { label: 'Ver todo el catálogo', to: '/medicaer/catalogo' },
              { label: 'Solicitar información', contact: 'medicaer', topic: 'Información del catálogo' },
              { label: 'Necesito asesoramiento', contact: 'medicaer', topic: 'Necesito asesoramiento' },
            ]}
          />
        </div>
      </section>

      <section className="section-y bg-mist" data-area="clinica">
        <div className="wrap">
          <h2>Cómo empezamos</h2>
          <Steps />
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <h2>Recursos para cuidar tu respiración</h2>
          <PillLinks items={TOPICS.map((label) => ({ to: '/recursos', label }))} />
        </div>
      </section>

      <section className="section-y" data-area="clinica">
        <div className="wrap">
          <h2>Lo que opinan nuestros pacientes</h2>
          {/* Integrar aquí las reseñas reales de Google cuando se conecte el Perfil de Empresa. */}
          <p>
            Puedes leer las opiniones en nuestra ficha de Google.{' '}
            <a href={SITE.mapsUrl}>Ver reseñas en Google</a>
          </p>
          <BreathLine className="my-6 h-[clamp(36px,6vw,64px)]" />
          <p className="font-display text-[clamp(1.7rem,4vw,2.8rem)] leading-tight text-accent-deep">
            Respirar bien lo cambia todo. Respira Conmigo.
          </p>
          <Ctas
            items={[
              { label: 'Pedir cita', contact: 'clinica' },
              { label: 'Contactar', to: '/contacto' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
