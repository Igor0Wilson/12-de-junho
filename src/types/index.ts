export interface Photo {
  id: string;
  url: string;
  caption: string;
  date?: string;
}

export interface TimelineEvent {
  id: string;
  iconType: "heart" | "smile" | "message" | "trophy" | "rose";
  title: string;
  description: string;
  date?: string;
}

export interface LetterContent {
  greeting: string;
  body: string[];
  closing: string;
}
