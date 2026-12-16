import { SvgXml } from 'react-native-svg';
import { logoLightXml } from '@/components/brand/logo-light-xml';

export function AutofixerLogo() {
  return (
    <SvgXml
      xml={logoLightXml}
      width={135}
      height={28}
      accessibilityRole="image"
      accessibilityLabel="Autofixer"
    />
  );
}
