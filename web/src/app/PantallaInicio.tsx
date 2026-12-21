import { Link } from '@tanstack/react-router';

import logo from '@/assets/marca/logo.svg';
import logoOscuro from '@/assets/marca/logo-oscuro.svg';
import { useGrupos } from '@/features/grupos/consultas';
import { mensajeDeError } from '@/features/grupos/mensajes';
import { PrimerGrupo } from '@/features/grupos/PrimerGrupo';

import { AvisoVersionNueva } from './actualizacion/AvisoVersionNueva';

export function PantallaInicio() {
  const grupos = useGrupos();

  return (
    <main className="pagina inicio">
      <h1 className="inicio__marca">
        <picture>
          <source srcSet={logoOscuro} media="(prefers-color-scheme: dark)" />
          <img src={logo} alt="Raíces" width={629} height={313} />
        </picture>
      </h1>
      <p className="inicio__descripcion">Programa de estimulación cognitiva inspirado en los principios de la CST.</p>

      <AvisoVersionNueva />

      {grupos.isPending && <p>Cargando…</p>}
      {grupos.isError && <p role="alert">No se pudieron abrir los datos de este dispositivo. Recargue la página.</p>}
      {grupos.data?.ok === false && <p role="alert">{mensajeDeError(grupos.data.error)}</p>}
      {grupos.data?.ok === true &&
        (grupos.data.valor.length === 0 ? (
          <PrimerGrupo />
        ) : (
          <section className="tarjeta" aria-labelledby="titulo-grupos">
            <h2 id="titulo-grupos">Grupos del centro</h2>
            <ul className="lista-simple">
              {grupos.data.valor.map((grupo) => (
                <li key={grupo.id}>{grupo.nombre}</li>
              ))}
            </ul>
            <Link to="/grupos" className="boton boton--contorno">
              Gestionar grupos
            </Link>
          </section>
        ))}
    </main>
  );
}
