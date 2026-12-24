import { Clients } from './components/Clients';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { MoreWork } from './components/MoreWork';
import { Skills } from './components/Skills';
import { Stage } from './components/Stage';
import { TourProvider } from './tour';

export default function App() {
  return (
    <TourProvider>
      <Header />
      <main>
        <Stage />
        <MoreWork />
        <Clients />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </TourProvider>
  );
}
