// Awards from FTC Events (team 16481), most recent seasons, de-duplicated.
// Source: https://ftc-events.firstinspires.org/team/16481
type AwardItem = {
  award: string;
  event: string;
  placement?: string;
  note: string; // what this award actually recognizes
};

type Season = {
  name: string;
  years: string;
  awards: AwardItem[];
};

export const seasons: Season[] = [
  {
    name: "DECODE",
    years: "2025–2026",
    awards: [
      {
        award: "Inspire Award",
        placement: "2nd Place",
        event: "The Play Space #8",
        note: "Judges recognized our robot design, teamwork and community outreach.",
      },
      {
        award: "Finalist Alliance",
        placement: "Captain",
        event: "The Play Space #8",
        note: "We picked our alliance partners and made it to the finals.",
      },
      {
        award: "Connect Award",
        event: "Folsom Qualifier #1",
        note: "We worked with local engineers and shared what we learned with other teams.",
      },
      {
        award: "Control Award",
        event: "NorCal Regional Championship",
        note: "We used sensors and computer vision to guide the robot during autonomous play.",
      },
      {
        award: "Sustainability Award",
        placement: "3rd Place",
        event: "Western Edge Premier, Sea Division",
        note: "Our team documented how we fund the season, train new members and keep our outreach programs running.",
      },
    ],
  },
  {
    name: "INTO THE DEEP",
    years: "2024–2025",
    awards: [
      {
        award: "Think Award",
        event: "NorCal East Bay League Tournament",
        note: "Our engineering notebook showed what we tested and how those tests changed the robot.",
      },
    ],
  },
];
