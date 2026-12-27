import { CloudDivider } from './components/CloudDivider';
import { CommandsWallSection } from './components/CommandsWallSection';
import { EconomySection } from './components/EconomySection';
import { FooterSection } from './components/FooterSection';
import { GossipSection } from './components/GossipSection';
import { HeroSection } from './components/HeroSection';
import { SecuritySection } from './components/SecuritySection';
import { WelcomeSection } from './components/WelcomeSection';

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-navy overflow-x-clip">
      <HeroSection />

      <main>
        <WelcomeSection />
        <CloudDivider topColor="#FFFFFF" bottomColor="#16224F" variant="puffy" />
        <GossipSection />
        <CloudDivider topColor="#16224F" bottomColor="#8CC0EE" variant="wavy" />
        <EconomySection />
        <CloudDivider topColor="#8CC0EE" bottomColor="#FFFFFF" variant="gentle" />
        <SecuritySection />
        <CloudDivider topColor="#FFFFFF" bottomColor="#8CC0EE" variant="puffy" />
        <CommandsWallSection />
      </main>

      <FooterSection />
    </div>
  );
}
