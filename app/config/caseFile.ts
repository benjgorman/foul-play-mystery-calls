// Everything about the mystery lives here: change a name once and it changes everywhere.

export const GAME_TITLE = "Foul Play";
export const GAME_SUBTITLE = "Mystery Calls";

export const victim = { name: "Lord Taupe", short: "Taupe" };
export const manor = "Taupe Towers";
export const inspector = { name: "Chief Inspector Greige", image: "images/greige.png" };

export type SuspectKey =
  | "mauve"
  | "piccalilli"
  | "magnolia"
  | "gherkin"
  | "satsuma"
  | "aubergine";

export interface ScriptLine {
  from: "caller" | "detective";
  text: string;
}

export interface SuspectProfile {
  key: SuspectKey; // also the CSS class that colours their button
  name: string;
  image: string;
  accent: string;
  motive: string;
  script: ScriptLine[]; // played in simulated calls
  summary: string; // written to the detective's notes afterwards
}

export const suspectProfiles: SuspectProfile[] = [
  {
    key: "mauve",
    name: "Miss Mauve",
    image: "images/mauve.png",
    accent: "#B784A7",
    motive:
      "Business rival of Lord Taupe. Recent news articles report disputes over a failed investment, which resulted in financial loss for Mauve. Left the dining room briefly and returned appearing pale.",
    script: [
      { from: "caller", text: "Miss Mauve speaking. Do be quick, Detective, I bill by the minute." },
      { from: "detective", text: "Where were you at 9:15 last night?" },
      { from: "caller", text: "In the hallway, on a business call. Then I heard the most dreadful thud." },
      { from: "detective", text: "You came back looking pale." },
      { from: "caller", text: "I am always pale. It is called breeding. Ask the Brigadier why his hands were covered in wax." },
      { from: "detective", text: "And the investment you lost?" },
      { from: "caller", text: "One does not murder a man over money. One sues him. Good evening." },
    ],
    summary:
      "Claims she was in the hallway on a business call when she heard a thud. Denies the failed investment was a motive. Pointed out the wax on Brigadier Piccalilli's hands.",
  },
  {
    key: "piccalilli",
    name: "Brigadier Piccalilli",
    image: "images/piccalilli.png",
    accent: "#E49B0F",
    motive:
      "Former military associate. Borrowed a substantial amount of money from Lord Taupe many years ago. The victim had been pressing for repayment, mostly as a running joke, as he knew Piccalilli was only now receiving his military pension. His hands contained traces of wax (allegedly from polishing his medals...).",
    script: [
      { from: "caller", text: "Brigadier Piccalilli here! Stand easy, Detective." },
      { from: "detective", text: "Where were you when Lord Taupe died?" },
      { from: "caller", text: "Snooker Room. Polishing my medals. All forty-one of them." },
      { from: "detective", text: "That explains the wax on your hands?" },
      { from: "caller", text: "Precisely! Beeswax. Perfectly innocent wax." },
      { from: "detective", text: "You owed him money." },
      { from: "caller", text: "And I was repaying it! Four pounds a month. Now, that Gherkin fellow was sweating all evening. Look into him. Dismissed!" },
    ],
    summary:
      "Says he was in the Snooker Room polishing his medals, which would explain the wax. Admits he owed the victim money. Says Mr. Gherkin was sweating all evening.",
  },
  {
    key: "magnolia",
    name: "Mrs. Magnolia",
    image: "images/magnolia.png",
    accent: "#F5E8D5",
    motive:
      "Housekeeper. Long-suffering worker, although known to be fond of Taupe. Reported seeing a shadow moving past the hallway moments before discovery of the body.",
    script: [
      { from: "caller", text: "Mrs. Magnolia, housekeeper. I have a soufflé in, so talk fast." },
      { from: "detective", text: "Where were you at the time of the murder?" },
      { from: "caller", text: "The Kitchen. Where I have been for thirty-one years, thank you very much." },
      { from: "detective", text: "Did you see anything unusual?" },
      { from: "caller", text: "A shadow, going past the hallway. Tall. Terrible posture." },
      { from: "detective", text: "I hear he was letting you go." },
      { from: "caller", text: "He was. And who would have found his slippers then? Poor silly man. Oh, the soufflé!" },
    ],
    summary:
      "Says she was in the Kitchen. Saw a tall shadow with terrible posture pass the hallway before the body was found. Confirms Lord Taupe was about to let her go.",
  },
  {
    key: "gherkin",
    name: "Mr. Gherkin",
    image: "images/gherkin.png",
    accent: "#00A550",
    motive:
      "Personal accountant. Financial records indicate discrepancies suggesting possible embezzlement. Displayed signs of nervousness when questioned on the night, frequently adjusting his tie.",
    script: [
      { from: "caller", text: "H-hello? Gherkin. Accountant. Is this call being recorded?" },
      { from: "detective", text: "Should that worry you? Where were you?" },
      { from: "caller", text: "The Library! Reviewing the accounts. Alone. Very alone." },
      { from: "detective", text: "The accounts with money missing?" },
      { from: "caller", text: "Missing is a strong word. I prefer... resting." },
      { from: "detective", text: "Who else had a reason to hurt him?" },
      { from: "caller", text: "Professor Aubergine! He turned down her grant. Is it hot in here? It is hot. Goodbye!" },
    ],
    summary:
      "Claims he was alone in the Library reviewing the accounts. Describes the missing money as \"resting\". Says Professor Aubergine was bitter about her rejected grant.",
  },
  {
    key: "satsuma",
    name: "Lord Satsuma",
    image: "images/satsuma.png",
    accent: "#E8772E",
    motive:
      "Neighbour, foul-mouthed socialite and old flame of the victim. Witnesses recall an argument with Taupe earlier in the evening.",
    script: [
      { from: "caller", text: "Satsuma. If this is about the hedge again, I shall scream." },
      { from: "detective", text: "It's about the murder." },
      { from: "caller", text: "Oh, thank heavens. I was in the Orangery, admiring the orchids." },
      { from: "detective", text: "Witnesses heard you arguing with Lord Taupe." },
      { from: "caller", text: "Darling, we argued for eleven years. That was the romantic part." },
      { from: "detective", text: "Did you see anyone near the Dining Room?" },
      { from: "caller", text: "Somebody slipped in just before the crash. I only caught the shoes. Sensible ones. Ghastly." },
    ],
    summary:
      "Says he was in the Orangery with the orchids. Admits arguing with the victim, an old flame. Saw someone in sensible shoes enter the Dining Room just before the crash.",
  },
  {
    key: "aubergine",
    name: "Professor Aubergine",
    image: "images/aubergine.png",
    accent: "#8E4585",
    motive:
      "Academic colleague. Professional rivalry with Lord Taupe. Recent grant proposal was not successful: Taupe was on the external committee.",
    script: [
      { from: "caller", text: "Professor Aubergine. I can offer you four minutes and one hypothesis." },
      { from: "detective", text: "Start with where you were." },
      { from: "caller", text: "The Study, examining his rare books. Two were shelved incorrectly. Barbaric." },
      { from: "detective", text: "He rejected your grant proposal." },
      { from: "caller", text: "He wrote \"lacks rigour\" in the margin. In crayon. I have moved on." },
      { from: "detective", text: "Have you?" },
      { from: "caller", text: "Statistically, no. But I heard him arguing about money earlier. Examine the accountant." },
    ],
    summary:
      "Says she was in the Study examining rare books. Still bitter about her rejected grant. Overheard the victim arguing about money and suggests looking at Mr. Gherkin.",
  },
];

export function chiefScript(accused: string, weapon: string): ScriptLine[] {
  return [
    { from: "caller", text: `Detective. ${inspector.name}. I have your warrant for ${accused} here.` },
    { from: "caller", text: `The murder weapon was the ${weapon}. You're quite sure about that?` },
    { from: "detective", text: "Certain, sir. It fits the coroner's report." },
    { from: "caller", text: "And the motive?" },
    { from: "detective", text: "It's all in my notes. The alibi doesn't hold up." },
    { from: "caller", text: `Hm. Bold. I'll send the officers to collect ${accused}. If you're wrong, I never took this call.` },
  ];
}

export function chiefSummary(accused: string, weapon: string): string {
  return `Accused ${accused} of using the ${weapon}. The Chief Inspector has accepted the warrant and sent officers.`;
}

export const weapons = [
  { name: "Croquet Mallet", icon: "🔨", text: "Found in the Orangery. Heavy and capable of blunt force trauma. Shows signs of recent cleaning." },
  { name: "Frozen Baguette", icon: "🥖", text: "From the Kitchen. Solid as a truncheon. Evidence is thawing, so please hurry." },
  { name: "Fondue Fork", icon: "🍴", text: "Found in the Study. Sharp, long and deeply unfashionable." },
  { name: "Trophy", icon: "🏆", text: "From the Snooker Room. Heavy brass with blood traces. Engraved \"Best Marrow, 1987\"." },
  { name: "Cast-Iron Teapot", icon: "🫖", text: "From the Library. Capable of deadly force. Dented, and still faintly warm." },
  { name: "Curtain Cord", icon: "🪢", text: "Found in the Music Room. Could be used for strangulation? Tasteful tassels." },
];
