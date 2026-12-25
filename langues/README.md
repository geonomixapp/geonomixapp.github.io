# Tournures (prototype)

Apprendre l'anglais et l'espagnol à un niveau avancé (B1 → C2), sur le modèle des cours de langue en France : **Reading, Listening, Writing, Speaking**, plus des cartes de **Vocabulary** avancé.

- **Menu principal** : choix de la langue, puis de l'activité ; chaque activité propose 10 exercices, filtrables par niveau.
- **Reading** : articles, dissertations, nouvelles, lettres, tribunes, portraits. Vrai / faux justifié par une citation, QCM sur le sens implicite et le ton, repérage de vocabulaire, questions ouvertes (idées attendues + réponse modèle), réaction personnelle.
- **Listening** : dialogues, flashs info, débats, cours, messages (lus par la synthèse vocale), et 4 conférences TED en anglais (intégrées sur GitHub Pages, lien vers TED.com ailleurs). Vocabulaire avant l'écoute, trous à compléter, questions.
- **Writing** : sujets de rédaction guidés (dissertations, lettres, récits, critiques) découpés en étapes avec conseils et banque de phrases utiles ; séries de phrases utiles à traduire ou reformuler.
- **Speaking** : répétition après le modèle (micro), puis prise de parole (opinion, débat, jeu de rôle, entretien, récit).
- **Vocabulary** : séries de 10 cartes C1–C2 par langue (nuances, argumentation, travail, expressions idiomatiques). On retourne la carte (sens, définition, exemple lu à voix haute), on note « Je savais / À revoir », puis on traduit une phrase du français qui doit employer le mot.
- **Correction souple** : comparaison à toutes les formulations acceptées ; accents et fautes de frappe signalés sans compter ; une erreur isolée dans une phrase longue reste acceptée ; une terminaison fausse (update / updated) compte comme une vraie erreur.

## Fichiers

- `index.html` : la page et son apparence
- `fiche.html` : fiche de révision générée à partir du contenu (vocabulaire des cartes avec corrigés, tournures, phrases pour rédiger, expressions des textes), avec recherche, mode auto-test et impression
- `app.js` : navigation, correction, audio, micro
- `en.js`, `es.js` : tout le contenu (tournures, textes, questions, sujets). Dans les réponses : `[mot]` = facultatif, `{a|b}` = au choix. Dans les textes : `[[expression|explication]]`.

Voix : synthèse vocale du navigateur. Micro : reconnaissance vocale de Chrome. Sur claude.ai, la page utilise la voix, la dictée et la correction détaillée de Claude.
