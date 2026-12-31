// City Clash, Saison 1: nur diese Datei wird nach jedem Clash geändert.
// Namen der Stadtteile genau wie in der Suche auf der Seite schreiben.
// ACHTUNG: Zurzeit stehen hier ERFUNDENE BEISPIELE. Vor dem ersten Clash alles leeren und "beispiel" auf false setzen.
window.CLASH = {
  beispiel: true,
  // Jeder Spieler, nur mit seiner Zustimmung:
  // "Spitzname": { heimat: "Äußere Neustadt", anfuehrer: "Luke Skywalker" },
  spieler: {
    "Raven":   { heimat: "Äußere Neustadt", anfuehrer: "Luke Skywalker" },
    "Havoc": { heimat: "Pieschen-Süd",    anfuehrer: "Darth Vader" },
    "Blaze":  { heimat: "Löbtau-Süd",      anfuehrer: "Sabine Wren" },
    "Phantom":  { heimat: "Blasewitz",       anfuehrer: "Leia Organa" },
    "Viper":   { heimat: "Prohlis-Nord",    anfuehrer: "Boba Fett" },
    "Frost":   { heimat: "Klotzsche",       anfuehrer: "Großinquisitor" },
  },
  // Eroberte Viertel: "Albertstadt": "Spitzname",
  erobert: {
    "Innere Neustadt": "Raven", "Leipziger Vorstadt": "Raven", "Radeberger Vorstadt": "Raven", "Albertstadt": "Raven",
    "Mickten": "Havoc", "Kaditz": "Havoc", "Trachau": "Havoc", "Pieschen-Nord/Trachenberge": "Havoc", "Friedrichstadt": "Havoc",
    "Löbtau-Nord": "Blaze", "Plauen": "Blaze", "Naußlitz": "Blaze", "Cotta": "Blaze",
    "Striesen-Ost": "Phantom", "Striesen-West": "Phantom", "Gruna": "Phantom",
    "Prohlis-Süd": "Viper", "Reick": "Viper",
    "Hellerau/Wilschdorf": "Frost",
  },
  befestigt: ["Pieschen-Nord/Trachenberge"],   // z. B. ["Albertstadt"]
  gesucht: "Havoc",   // Spitzname, auf den das Kopfgeld steht
  naechster: "Beispielansicht: Alle Spieler und Viertel sind erfunden. Der Termin folgt."
};
