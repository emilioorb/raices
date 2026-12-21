import { Link } from '@tanstack/react-router';

import logo from '@/assets/marca/logo.svg';
import logoOscuro from '@/assets/marca/logo-oscuro.svg';
import { useGrupos } from '@/features/grupos/consultas';
import { mensajeDeError } from '@/features/grupos/mensajes';
import { PrimerGrupo } from '@/features/grupos/PrimerGrupo';
import { useSesionEnCurso } from '@/features/sesion/consultas';
import { EmpezarSesion } from '@/features/sesion/EmpezarSesion';
import { mensajeDeErrorDeSesion } from '@/features/sesion/mensajes';
import { SesionSinTerminar } from '@/features/sesion/SesionSinTerminar';

import { AvisoVersionNueva } from './actualizacion/AvisoVersionNueva';

function Contenido() {
  const grupos = useGrupos();
  const sesion = useSesionEnCurso();

  if (grupos.isPending || sesion.isPending) return <p>Cargando…</p>;
  if (grupos.isError || sesion.isError) {
    return <p role="alert">No se pudieron abrir los datos de este dispositivo. Recargue la página.</p>;
  }
  if (!grupos.data.ok) return <p role="alert">{mensajeDeError(grupos.data.error)}</p>;
  if (!sesion.data.ok) return <p role="alert">{mensajeDeErrorDeSesion(sesion.data.error)}</p>;

  if (sesion.data.valor !== null) return <SesionSinTerminar sesion={sesion.data.valor} />;
  if (grupos.data.valor.length === 0) return <PrimerGrupo />;

  return (
    <>
      <EmpezarSesion grupos={grupos.data.valor} />
      <Link to="/grupos" className="boton boton--contorno">
        Gestionar grupos
      </Link>
    </>
  );
}

export function PantallaInicio() {
  return (
    <main className="pagina inicio">
      <div className="inicio__cabecera">
        <h1 className="inicio__marca">
          <picture>
            <source srcSet={logoOscuro} media="(prefers-color-scheme: dark)" />
            <img src={logo} alt="Raíces" width={445} height={129} />
          </picture>
        </h1>
        <p className="inicio__descripcion">Programa de estimulación cognitiva inspirado en los principios de la CST.</p>
      </div>
      <div className="inicio__contenido">
        <AvisoVersionNueva />
        <Contenido />
      </div>
    </main>
  );
}
