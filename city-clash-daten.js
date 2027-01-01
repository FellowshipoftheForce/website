// City Clash, Saison 1: nur diese Datei wird nach jedem Clash geändert.
// Namen der Planeten genau wie in der Suche auf der Seite schreiben.
// ACHTUNG: Zurzeit stehen hier ERFUNDENE BEISPIELE. Vor dem ersten Clash alles leeren und "beispiel" auf false setzen.
// partien: nach jedem Clash je Match eine Zeile. sieger: Name oder null (Unentschieden); dazu "erobert" oder "befestigt": Planet; "datum" optional.
window.CLASH = {
 "beispiel": true,
 "spieler": {
  "BeSiegfried": {
   "heimat": "Mustafar",
   "anfuehrer": "Darth Vader"
  },
  "Cedi Unlimited": {
   "heimat": "D'Qar",
   "anfuehrer": "Luke Skywalker"
  },
  "Ser Roderik": {
   "heimat": "Ahch-To",
   "anfuehrer": "Sabine Wren"
  },
  "Sith Happens": {
   "heimat": "Kamino",
   "anfuehrer": "Leia Organa"
  },
  "Tap Tap Bounce": {
   "heimat": "Corellia",
   "anfuehrer": "Boba Fett"
  },
  "Soeri2203": {
   "heimat": "Kijimi",
   "anfuehrer": "Großinquisitor"
  },
  "Cardi Prime": {
   "heimat": "Kessel",
   "anfuehrer": "Han Solo"
  },
  "Lord Glatze": {
   "heimat": "Jakku",
   "anfuehrer": "Ahsoka Tano"
  },
  "Nika": {
   "heimat": "Scarif",
   "anfuehrer": "Cassian Andor"
  },
  "LangerAal": {
   "heimat": "Malastare",
   "anfuehrer": "Grand Admiral Thrawn"
  },
  "Dragonslyer91": {
   "heimat": "Mandalore",
   "anfuehrer": "Iden Versio"
  },
  "Darth Jar Jar": {
   "heimat": "Numidia",
   "anfuehrer": "Grand Moff Tarkin"
  },
  "Kanickel": {
   "heimat": "Ferrix",
   "anfuehrer": "Hera Syndulla"
  }
 },
 "erobert": {
  "Dagobah": "BeSiegfried",
  "Yavin 4": "Cedi Unlimited",
  "Zeffo": "Ser Roderik",
  "Tatooine": "Sith Happens",
  "Alderaan": "Tap Tap Bounce",
  "Pasaana": "Soeri2203",
  "Nevarro": "Cardi Prime",
  "Koboh": "Lord Glatze",
  "Christophsis": "Nika",
  "Naboo": "LangerAal",
  "Dathomir": "Dragonslyer91",
  "Coruscant": "Darth Jar Jar",
  "Onderon": "Kanickel",
  "Bespin": "BeSiegfried",
  "Cantonica": "Cedi Unlimited",
  "Ilum": "Ser Roderik",
  "Rodia": "Sith Happens",
  "Duro": "Tap Tap Bounce",
  "Dantooine": "Soeri2203",
  "Sorgan": "Cardi Prime",
  "Vandor": "Lord Glatze",
  "Utapau": "Nika",
  "Sullust": "LangerAal",
  "Hoth": "BeSiegfried",
  "Mon Cala": "Cedi Unlimited",
  "Exegol": "Ser Roderik",
  "Eadu": "Sith Happens",
  "Kuat": "Tap Tap Bounce",
  "Mygeeto": "Soeri2203",
  "Savareen": "BeSiegfried",
  "Concord Dawn": "Cedi Unlimited",
  "Ajan Kloss": "Ser Roderik",
  "Takodana": "BeSiegfried"
 },
 "befestigt": [
  "Dagobah"
 ],
 "gesucht": "BeSiegfried",
 "naechster": "",
 "partien": [
  {
   "clash": 2,
   "a": "BeSiegfried",
   "b": "Cedi Unlimited",
   "sieger": "BeSiegfried",
   "erobert": "Dagobah"
  },
  {
   "clash": 2,
   "a": "Cedi Unlimited",
   "b": "Soeri2203",
   "sieger": "Cedi Unlimited",
   "erobert": "Yavin 4"
  },
  {
   "clash": 2,
   "a": "Ser Roderik",
   "b": "Dragonslyer91",
   "sieger": "Ser Roderik",
   "erobert": "Zeffo"
  },
  {
   "clash": 2,
   "a": "Sith Happens",
   "b": "Tap Tap Bounce",
   "sieger": "Sith Happens",
   "erobert": "Tatooine"
  },
  {
   "clash": 2,
   "a": "Tap Tap Bounce",
   "b": "Lord Glatze",
   "sieger": "Tap Tap Bounce",
   "erobert": "Alderaan"
  },
  {
   "clash": 2,
   "a": "Soeri2203",
   "b": "Kanickel",
   "sieger": "Soeri2203",
   "erobert": "Pasaana"
  },
  {
   "clash": 2,
   "a": "Cardi Prime",
   "b": "Nika",
   "sieger": "Cardi Prime",
   "erobert": "Nevarro"
  },
  {
   "clash": 2,
   "a": "Lord Glatze",
   "b": "LangerAal",
   "sieger": "Lord Glatze",
   "erobert": "Koboh"
  },
  {
   "clash": 2,
   "a": "Nika",
   "b": "Darth Jar Jar",
   "sieger": "Nika",
   "erobert": "Christophsis"
  },
  {
   "clash": 2,
   "a": "LangerAal",
   "b": "Cardi Prime",
   "sieger": "LangerAal",
   "erobert": "Naboo"
  },
  {
   "clash": 2,
   "a": "Dragonslyer91",
   "b": "Darth Jar Jar",
   "sieger": "Dragonslyer91",
   "erobert": "Dathomir"
  },
  {
   "clash": 2,
   "a": "Darth Jar Jar",
   "b": "Sith Happens",
   "sieger": "Darth Jar Jar",
   "erobert": "Coruscant"
  },
  {
   "clash": 2,
   "a": "Kanickel",
   "b": "BeSiegfried",
   "sieger": "Kanickel",
   "erobert": "Onderon"
  },
  {
   "clash": 2,
   "a": "Ser Roderik",
   "b": "Nika",
   "sieger": null
  },
  {
   "clash": 2,
   "a": "Lord Glatze",
   "b": "Dragonslyer91",
   "sieger": null
  },
  {
   "clash": 3,
   "a": "BeSiegfried",
   "b": "Ser Roderik",
   "sieger": "BeSiegfried",
   "erobert": "Bespin"
  },
  {
   "clash": 3,
   "a": "Cedi Unlimited",
   "b": "Soeri2203",
   "sieger": "Cedi Unlimited",
   "erobert": "Cantonica"
  },
  {
   "clash": 3,
   "a": "Ser Roderik",
   "b": "Dragonslyer91",
   "sieger": "Ser Roderik",
   "erobert": "Ilum"
  },
  {
   "clash": 3,
   "a": "Sith Happens",
   "b": "Tap Tap Bounce",
   "sieger": "Sith Happens",
   "erobert": "Rodia"
  },
  {
   "clash": 3,
   "a": "Tap Tap Bounce",
   "b": "Lord Glatze",
   "sieger": "Tap Tap Bounce",
   "erobert": "Duro"
  },
  {
   "clash": 3,
   "a": "Soeri2203",
   "b": "Kanickel",
   "sieger": "Soeri2203",
   "erobert": "Dantooine"
  },
  {
   "clash": 3,
   "a": "Cardi Prime",
   "b": "Nika",
   "sieger": "Cardi Prime",
   "erobert": "Sorgan"
  },
  {
   "clash": 3,
   "a": "Lord Glatze",
   "b": "LangerAal",
   "sieger": "Lord Glatze",
   "erobert": "Vandor"
  },
  {
   "clash": 3,
   "a": "Nika",
   "b": "Darth Jar Jar",
   "sieger": "Nika",
   "erobert": "Utapau"
  },
  {
   "clash": 3,
   "a": "LangerAal",
   "b": "Cardi Prime",
   "sieger": "LangerAal",
   "erobert": "Sullust"
  },
  {
   "clash": 3,
   "a": "Dragonslyer91",
   "b": "Cedi Unlimited",
   "sieger": null
  },
  {
   "clash": 3,
   "a": "Darth Jar Jar",
   "b": "Kanickel",
   "sieger": null
  },
  {
   "clash": 4,
   "a": "BeSiegfried",
   "b": "Kanickel",
   "sieger": "BeSiegfried",
   "erobert": "Hoth"
  },
  {
   "clash": 4,
   "a": "Cedi Unlimited",
   "b": "Sith Happens",
   "sieger": "Cedi Unlimited",
   "erobert": "Mon Cala"
  },
  {
   "clash": 4,
   "a": "Ser Roderik",
   "b": "Dragonslyer91",
   "sieger": "Ser Roderik",
   "erobert": "Exegol"
  },
  {
   "clash": 4,
   "a": "Sith Happens",
   "b": "Tap Tap Bounce",
   "sieger": "Sith Happens",
   "erobert": "Eadu"
  },
  {
   "clash": 4,
   "a": "Tap Tap Bounce",
   "b": "Soeri2203",
   "sieger": "Tap Tap Bounce",
   "erobert": "Kuat"
  },
  {
   "clash": 4,
   "a": "Soeri2203",
   "b": "Darth Jar Jar",
   "sieger": "Soeri2203",
   "erobert": "Mygeeto"
  },
  {
   "clash": 4,
   "a": "LangerAal",
   "b": "Cardi Prime",
   "sieger": null
  },
  {
   "clash": 5,
   "a": "BeSiegfried",
   "b": "Ser Roderik",
   "sieger": "BeSiegfried",
   "erobert": "Savareen"
  },
  {
   "clash": 5,
   "a": "Cedi Unlimited",
   "b": "Lord Glatze",
   "sieger": "Cedi Unlimited",
   "erobert": "Concord Dawn"
  },
  {
   "clash": 5,
   "a": "Ser Roderik",
   "b": "Kanickel",
   "sieger": "Ser Roderik",
   "erobert": "Ajan Kloss"
  },
  {
   "clash": 5,
   "a": "BeSiegfried",
   "b": "Cardi Prime",
   "sieger": "BeSiegfried",
   "erobert": "Takodana"
  },
  {
   "clash": 5,
   "a": "BeSiegfried",
   "b": "Sith Happens",
   "sieger": "BeSiegfried",
   "befestigt": "Dagobah"
  },
  {
   "clash": 5,
   "a": "Nika",
   "b": "LangerAal",
   "sieger": null
  }
 ]
};
