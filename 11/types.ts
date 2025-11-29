export interface Track {
  file: File;
  id: string;
  url: string;
  name: string;
  artist?: string;
  duration?: number;
}

export enum PlayMode {
  SEQUENCE = 'SEQUENCE',
  LOOP = 'LOOP',
  SHUFFLE = 'SHUFFLE',
}