// City Clash, Saison 1: nur diese Datei wird nach jedem Clash geändert.
// Namen der Stadtteile genau wie in der Suche auf der Seite schreiben.
// ACHTUNG: Zurzeit stehen hier ERFUNDENE BEISPIELE. Vor dem ersten Clash alles leeren und "beispiel" auf false setzen.
window.CLASH = {
  beispiel: true,
  // Jeder Spieler, nur mit seiner Zustimmung:
  // "Spitzname": { heimat: "Äußere Neustadt", anfuehrer: "Luke Skywalker" },
  spieler: {
    "Nova":   { heimat: "Äußere Neustadt", anfuehrer: "Luke Skywalker" },
    "Kessel": { heimat: "Pieschen-Süd",    anfuehrer: "Darth Vader" },
    "Falke":  { heimat: "Löbtau-Süd",      anfuehrer: "Sabine Wren" },
    "Komet":  { heimat: "Blasewitz",       anfuehrer: "Leia Organa" },
    "Rook":   { heimat: "Prohlis-Nord",    anfuehrer: "Boba Fett" },
    "Echo":   { heimat: "Klotzsche",       anfuehrer: "Großinquisitor" },
  },
  // Eroberte Viertel: "Albertstadt": "Spitzname",
  erobert: {
    "Innere Neustadt": "Nova", "Leipziger Vorstadt": "Nova", "Radeberger Vorstadt": "Nova", "Albertstadt": "Nova",
    "Mickten": "Kessel", "Kaditz": "Kessel", "Trachau": "Kessel", "Pieschen-Nord/Trachenberge": "Kessel", "Friedrichstadt": "Kessel",
    "Löbtau-Nord": "Falke", "Plauen": "Falke", "Naußlitz": "Falke", "Cotta": "Falke",
    "Striesen-Ost": "Komet", "Striesen-West": "Komet", "Gruna": "Komet",
    "Prohlis-Süd": "Rook", "Reick": "Rook",
    "Hellerau/Wilschdorf": "Echo",
  },
  befestigt: ["Pieschen-Nord/Trachenberge"],   // z. B. ["Albertstadt"]
  gesucht: "Kessel",   // Spitzname, auf den das Kopfgeld steht
  naechster: "Beispielansicht: Alle Spieler und Viertel sind erfunden. Der Termin folgt."
};
