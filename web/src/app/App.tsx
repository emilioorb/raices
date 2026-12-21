import logo from '@/assets/marca/logo.svg';
import logoOscuro from '@/assets/marca/logo-oscuro.svg';

import './App.css';

export function App() {
  return (
    <main className="inicio">
      <h1 className="inicio__marca">
        <picture>
          <source srcSet={logoOscuro} media="(prefers-color-scheme: dark)" />
          <img src={logo} alt="Raíces" width={629} height={313} />
        </picture>
      </h1>
      <p className="inicio__descripcion">
        Programa de estimulación cognitiva inspirado en los principios de la CST.
      </p>
    </main>
  );
}
