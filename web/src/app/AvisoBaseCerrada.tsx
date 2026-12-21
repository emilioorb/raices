import { useEffect, useState } from 'react';

import { alCerrarseLaBase, type MotivoDeCierre } from '@/lib/almacen/base';

const MENSAJES: Record<MotivoDeCierre, string> = {
  'version-nueva-en-otra-pestana': 'Raíces se actualizó en otra ventana. Recargue esta para seguir.',
  'cerrada-por-el-navegador': 'El navegador cerró los datos de Raíces. Recargue la página para seguir.',
  'otra-ventana-la-tiene-abierta': 'Hay otra ventana de Raíces con una versión anterior. Ciérrela y recargue esta.',
};

export function AvisoBaseCerrada() {
  const [motivo, setMotivo] = useState<MotivoDeCierre | null>(null);

  useEffect(() => alCerrarseLaBase(setMotivo), []);

  if (motivo === null) return null;

  return (
    <div className="aviso aviso--error" role="alert">
      <p>{MENSAJES[motivo]}</p>
      <button type="button" className="boton boton--primario" onClick={() => { window.location.reload(); }}>
        Recargar
      </button>
    </div>
  );
}
