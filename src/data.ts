import { Law, Helpline } from "../types";

export const lawsData: Law[] = [
  {
    id: "l1",
    title: "Protection Against Harassment of Women at the Workplace Act, 2010",
    level: "National",
    description: "A landmark federal law designed to create a safe working environment for women, free from harassment, abuse, and intimidation.",
    keyPoints: [
      "Mandates all organizations to form a 3-member Inquiry Committee.",
      "Defines sexual harassment comprehensively, including hostile work environments.",
      "Provides a direct channel to the Federal/Provincial Ombudsperson if internal committees fail."
    ]
  },
  {
    id: "l2",
    title: "Punjab Protection of Women Against Violence Act, 2016",
    level: "Provincial",
    province: "Punjab",
    description: "Provides comprehensive protection to women against a range of violent acts including domestic, emotional, psychological, and economic abuse.",
    keyPoints: [
      "Establishment of Violence Against Women Centers (VAWCs).",
      "Provisions for protection orders, residence orders, and monetary orders.",
      "GPS tracking of offenders in severe cases."
    ]
  },
  {
    id: "l3",
    title: "Sindh Child Marriages Restraint Act, 2013",
    level: "Provincial",
    province: "Sindh",
    description: "Prohibits the marriage of children and raises the minimum age of marriage to 18 years for both males and females in Sindh.",
    keyPoints: [
      "Declares marriage under 18 a punishable offense.",
      "Penalties for those who solemnize or facilitate child marriages.",
      "Makes the offense cognizable, non-bailable, and non-compoundable."
    ]
  },
  {
    id: "l4",
    title: "Prevention of Electronic Crimes Act (PECA), 2016",
    level: "National",
    description: "Contains specific provisions to protect women from online harassment, cyberstalking, and non-consensual sharing of intimate images.",
    keyPoints: [
      "Criminalizes blackmailing and cyberstalking.",
      "Provides mechanisms to report and remove explicit content through PTA.",
      "Severe penalties for identity theft and spoofing."
    ]
  }
];

export const helplinesData: Helpline[] = [
  {
    id: "h1",
    name: "Police Emergency",
    number: "15",
    description: "Immediate police assistance across Pakistan.",
    type: "Emergency"
  },
  {
    id: "h2",
    name: "Punjab Women's Toll-Free Helpline",
    number: "1043",
    description: "Managed by Punjab Commission on the Status of Women (PCSW). Provides legal advice, psychosocial counseling, and grievance redressal.",
    type: "Government"
  },
  {
    id: "h3",
    name: "Ministry of Human Rights Helpline",
    number: "1099",
    description: "Federal helpline for legal advice and reporting human rights violations.",
    type: "Government"
  },
  {
    id: "h4",
    name: "Cyber Crime Wing (FIA)",
    number: "1991",
    description: "Report online harassment, blackmailing, and cyberstalking.",
    type: "Government"
  },
  {
    id: "h5",
    name: "AGHS Legal Aid Cell",
    number: "042-35842259",
    description: "Provides free legal aid and representation to women and children.",
    type: "NGO"
  },
  {
    id: "h6",
    name: "Rozan Helpline",
    number: "0800-22444",
    description: "Psychological and emotional support for survivors of gender-based violence.",
    type: "NGO"
  }
];
