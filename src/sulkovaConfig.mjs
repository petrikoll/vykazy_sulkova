export const EMPLOYEE = {
  id: "jana-sulkova",
  name: "Jana Sulková, DiS.",
  exportName: "Jana_Sulkova",
  globalFte: 1,
};

export const PROJECTS = {
  "cech-zamestnanost": {
    projectId: "cech-zamestnanost",
    shortName: "CECH_ZAM",
    name: "Řešení zaměstnanosti a zaměstnatelnosti osob na Osoblažsku 2026+",
    regNumber: "CZ.03.01.01/00/25_086/0006246",
    organization: "Osoblažský cech, z.ú.",
  },
  "mas-dluhy": {
    projectId: "mas-dluhy",
    shortName: "MAS_DLUHY",
    name: "Řešení oblasti dluhové problematiky na území MAS",
    regNumber: "CZ.03.02.01/00/25_084/0006297",
    organization: "Rozvoj Krnovska o.p.s. / partner Osoblažský cech, z.ú.",
  },
};

export const ROLES = [
  {
    id: "pracovni-poradce-zam",
    projectId: "cech-zamestnanost",
    positionId: "pracovni-poradce-zam",
    positionName: "Pracovní poradce",
    exportRoleName: "Pracovni_poradce",
    fte: 0.25,
    budgetCode: "1.1.1.1",
    contractType: "PS",
    activitySetId: "pracovni-poradce-zam",
    activities: [
      "Individuální pracovní poradenství a plánování podpory účastníků projektu, včetně mapování bariér, pracovních možností a aktualizace individuálního plánu rozvoje.",
      "Podpora účastníků při rozvoji pracovních kompetencí a orientaci na trhu práce, zejména při tvorbě životopisu, přípravě na pohovor a posilování motivace k legálnímu zaměstnání.",
      "Spolupráce se zaměstnavateli, Úřadem práce a dalšími aktéry při podpoře pracovního uplatnění, nástupu do zaměstnání a udržení pracovního místa.",
    ],
  },
  {
    id: "dluhovy-poradce-zam",
    projectId: "cech-zamestnanost",
    positionId: "dluhovy-poradce-zam",
    positionName: "Dluhový poradce",
    exportRoleName: "Dluhovy_poradce",
    fte: 0.25,
    budgetCode: "1.1.1.2",
    contractType: "PS",
    activitySetId: "dluhovy-poradce-zam",
    activities: [
      "Mapování finanční a dluhové situace účastníků ve vazbě na pracovní uplatnění, stabilizaci příjmů a možnosti řešení závazků.",
      "Individuální dluhové poradenství zaměřené na stabilizaci situace účastníka, včetně rozpočtu domácnosti, splátkových kalendářů a komunikace s věřiteli či institucemi.",
      "Finanční edukace a spolupráce s pracovním poradcem při odstraňování dluhových bariér pro získání nebo udržení legálního zaměstnání.",
    ],
  },
  {
    id: "dluhovy-poradce-mas-putovni",
    projectId: "mas-dluhy",
    positionId: "dluhovy-poradce-mas-putovni",
    positionName: "Dluhový poradce - putovní poradna",
    exportRoleName: "Dluhovy_poradce_putovni",
    fte: 0.5,
    budgetCode: "1.1.1.3",
    contractType: "PS",
    activitySetId: "dluhovy-poradce-mas-putovni",
    activities: [
      "Terénní a individuální dluhové poradenství pro klienty v území MAS, včetně prvotního kontaktu, mapování dluhů a orientace ve finanční situaci klienta.",
      "Podpora klientů při řešení exekucí, oddlužení a komunikaci s institucemi, včetně přípravy podkladů, jednání s věřiteli a návazné podpory.",
      "Edukace, síťování a vedení dokumentace v rámci putovní poradny, včetně finanční a právní gramotnosti, spolupráce s obcemi, Úřadem práce a návaznými službami.",
    ],
  },
];

export const DEFAULT_ABSENCES = {
  vacation: 0,
  sickLeave: 0,
  otherObstacles: 0,
  otherObstaclesUnit: "days",
  doctorVisitHours: 0,
  holiday: 0,
};
