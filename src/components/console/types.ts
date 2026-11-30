export type ConsoleModalType =
  | 'work'
  | 'about'
  | 'evals'
  | 'stack'
  | 'contact'
  | 'resume'
  | null;

export interface KeycapConfig {
  id: string;
  letter: string;
  sublabel: string;
  destination: ConsoleModalType;
  directUrl?: string;
  screenTitle: string;
  screenDescription: string;
  bgHex: string;
  baseHex: string;
  inkHex: string;
  coords: {
    leftPercent: number;
    topPercent: number;
    widthPercent: number;
    heightPercent: number;
  };
  size: 'large' | 'small' | 'bar';
}
