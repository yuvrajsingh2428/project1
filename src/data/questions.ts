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
    text: "Will you go on another date night with me, Nidhi? ❤️",
    interaction: "runaway",
    yesLabel: "YES ALWAYS ❤️",
    noLabel: "NO WAY",
    funnyMessages: [
      "Nice try Nidhi 😂",
      "You almost got me!",
      "Too slow 😭",
      "Why are you trying to click NO?",
      "Just press YES Nidhi 😭",
      "I can run all day 😤",
      "The button is scared of you 😂",
      "Give up already Nidhi 💀",
    ],
  },
  {
    id: 2,
    text: "Do you still think I'm cute after seeing my morning face? 👀",
    interaction: "sure",
    yesLabel: "YES SO CUTE ❤️",
    noLabel: "NOPE",
    funnyMessages: [
      "Are you sure about that, Nidhi?",
      "Really sure? Think of my bedhead 🤨",
      "Think carefully... your relationship status depends on this 🧐",
      "Your answer is under review by the love council.",
      "Okay fine... you know I'm adorable 😌❤️",
    ],
  },
  {
    id: 3,
    text: "Do you love me more than your favorite snacks? ❤️",
    interaction: "shrinking",
    yesLabel: "YES 100% ❤️",
    noLabel: "NO WAY",
    funnyMessages: [
      "That NO button is shrinking...",
      "Still trying to click it, Nidhi?",
      "Babe, really? 😂",
      "It's microscopic now 😭",
    ],
  },
  {
    id: 4,
    text: "Will you tolerate my chaotic nonsense for the rest of our lives? 😂",
    interaction: "analysis",
    yesLabel: "YES ABSOLUTELY",
    noLabel: "NO",
  },
  {
    id: 5,
    text: "Am I your absolute favorite person in the whole universe? 🥺",
    interaction: "betrayal",
    yesLabel: "YES MY FAVORITE ❤️",
    noLabel: "NO",
  },
];

export const finalQuestion = {
  id: 6,
  text: "Will you officially renew your subscription as my girlfriend forever, Nidhi Singh? ❤️",
  interaction: "final" as InteractionType,
  yesLabel: "RENEW FOREVER ❤️",
  noLabel: "CANCEL SUBSCRIPTION",
  funnyMessages: [
    "Cancellation failed Nidhi 😂",
    "Subscription cannot be canceled! 😤",
    "Nice try 😭",
    "Okay okay... you have to click RENEW FOREVER anyway 😌",
  ],
};
