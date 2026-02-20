// Registry Pattern: Central export point for all UI components
// Import section components here and add them to the UI object

import FeaturesGrid from './sections/features/Grid.jsx';
import ServicesList from './sections/services/List.jsx';
import ContactForm from './sections/contact/Form.jsx';
import SocialIcons from './sections/social/Icons.jsx';
import WhatsAppButton from './ui/WhatsAppButton.jsx';
import HeroWave from './ui/dynamic-wave-canvas-background.jsx';
import { ShineBorder } from './ui/shine-border';
import { TypingAnimation } from './ui/typing-animation';

// Header components
import HeaderV1 from './sections/header/HeaderV1.jsx';
import HeaderV2 from './sections/header/HeaderV2.jsx';
import HeaderV3 from './sections/header/HeaderV3.jsx';
import HeaderV4 from './sections/header/HeaderV4.jsx';

// Footer components
import FooterV1 from './sections/footer/FooterV1.jsx';
import FooterV2 from './sections/footer/FooterV2.jsx';
import FooterV3 from './sections/footer/FooterV3.jsx';
import FooterV4 from './sections/footer/FooterV4.jsx';

// UI object with hierarchical component access
export const UI = {
  Header: {
    V1: HeaderV1,
    V2: HeaderV2,
    V3: HeaderV3,
    V4: HeaderV4,
  },
  Footer: {
    V1: FooterV1,
    V2: FooterV2,
    V3: FooterV3,
    V4: FooterV4,
  },
  Features: {
    Grid: FeaturesGrid,
  },
  Services: {
    List: ServicesList,
  },
  ContactForm: ContactForm,
  SocialIcons: SocialIcons,
  WhatsAppButton: WhatsAppButton,
  HeroWave: HeroWave,
  ShineBorder: ShineBorder,
  TypingAnimation: TypingAnimation,
};

// Convenience exports for common variants
export const Header = HeaderV1;
export const Footer = FooterV1;

// Default export for backward compatibility
export default UI;
