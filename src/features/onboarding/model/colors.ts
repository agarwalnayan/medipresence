import type { CSSProperties } from "react";

const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: string): boolean {
  return HEX_PATTERN.test(value.trim());
}

function hexToHslChannels(hex: string): string | null {
  const value = hex.trim();
  if (!HEX_PATTERN.test(value)) return null;
  const r = parseInt(value.slice(1, 3), 16) / 255;
  const g = parseInt(value.slice(3, 5), 16) / 255;
  const b = parseInt(value.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  let hue = 0;
  let saturation = 0;

  if (max !== min) {
    const delta = max - min;
    saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case r:
        hue = (g - b) / delta + (g < b ? 6 : 0);
        break;
      case g:
        hue = (b - r) / delta + 2;
        break;
      default:
        hue = (r - g) / delta + 4;
        break;
    }
    hue *= 60;
  }

  return `${Math.round(hue)} ${Math.round(saturation * 100)}% ${Math.round(lightness * 100)}%`;
}

/**
 * CSS custom properties applied on the owner preview wrapper. Tailwind colours
 * read these variables, so the preview picks up the owner's brand colours while
 * the onboarding and dashboard UI keeps the default MediPresence palette.
 */
export function previewBrandStyle(primaryColor: string, secondaryColor: string): CSSProperties {
  const style: Record<string, string> = {};
  const primary = hexToHslChannels(primaryColor);
  const secondary = hexToHslChannels(secondaryColor);
  if (primary) {
    style["--primary"] = primary;
    style["--ring"] = primary;
  }
  if (secondary) {
    style["--accent"] = secondary;
  }
  return style as CSSProperties;
}
