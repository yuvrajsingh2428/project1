export type InteractionType =
  | "runaway"
  | "sure"
  | "shrinking"
  | "analysis"
  | "betrayal"
  | "final";

export interface Question {
  id: number;
  text: string;
  interaction: InteractionType;
  yesLabel?: string;
  noLabel?: string;
  funnyMessages?: string[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Will you go on a date with me? ❤️",
    interaction: "runaway",
    yesLabel: "YES ❤️",
    noLabel: "NO",
    funnyMessages: [
      "Nice try 😂",
      "You almost got me.",
      "Too slow 😭",
      "Why are you doing this?",
      "Just press YES 😭",
      "I can do this all day 😤",
      "The button is scared of you 😂",
      "Give up already 💀",
    ],
  },
  {
    id: 2,
    text: "Do you think I'm cute? 👀",
    interaction: "sure",
    yesLabel: "YES ❤️",
    noLabel: "NO",
    funnyMessages: [
      "Are you sure?",
      "Really sure?",
      "Think carefully... 🤨",
      "Your answer has been reviewed.",
      "Okay fine 😭",
    ],
  },
  {
    id: 3,
    text: "Do you like me? ❤️",
    interaction: "shrinking",
    yesLabel: "YES ❤️",
    noLabel: "NO",
    funnyMessages: [
      "That's getting difficult...",
      "Still trying?",
      "Bro...",
      "😭",
    ],
  },
  {
    id: 4,
    text: "Will you tolerate my nonsense forever? 😂",
    interaction: "analysis",
    yesLabel: "YES",
    noLabel: "NO",
  },
  {
    id: 5,
    text: "Am I your favorite person? 🥺",
    interaction: "betrayal",
    yesLabel: "YES ❤️",
    noLabel: "NO",
  },
];

export const finalQuestion = {
  id: 6,
  text: "Will you be mine? ❤️",
  interaction: "final" as InteractionType,
  yesLabel: "YES ❤️",
  noLabel: "NO",
  funnyMessages: [
    "Nice try 😭",
    "Not happening 😂",
    "The button says no to you 😤",
    "Okay okay... you can have your answer.",
  ],
};
