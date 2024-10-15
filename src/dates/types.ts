export interface Duration {
  years?: number;
  months?: number;
  weeks?: number;
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}

export interface AddOptions {
  in?: Date;
}

export interface Interval {
  start: Date | number;
  end: Date | number;
}

export interface Options {
  inclusive?: boolean;
  in?: any;
}

