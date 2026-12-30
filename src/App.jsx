import Hero from './components/Hero.jsx';
import Navigacija from './components/Navigacija.jsx';
import Provera from './components/Provera.jsx';
import Prepiska from './components/Prepiska.jsx';
import Potrebe from './components/Potrebe.jsx';
import CrkvaIliPrevara from './components/CrkvaIliPrevara.jsx';
import AkoSiPrevaren from './components/AkoSiPrevaren.jsx';
import PomocBliznjem from './components/PomocBliznjem.jsx';
import OKnjizi from './components/OKnjizi.jsx';
import Podnozje from './components/Podnozje.jsx';

export default function App() {
  return (
    <>
      <div className="bg" aria-hidden="true" />
      <Hero />
      <Navigacija />
      <main>
        <Provera />
        <Prepiska />
        <Potrebe />
        <CrkvaIliPrevara />
        <AkoSiPrevaren />
        <PomocBliznjem />
        <OKnjizi />
      </main>
      <Podnozje />
    </>
  );
}
