// Text for the belt-exam practice quiz (/practice/en and /practice/de).
//
// The practice quiz exists in English and German only, like the real exam
// quiz (Google Forms). There is no French version on purpose.
//
// The QUESTIONS are not edited here: they come from the quiz project's master
// spreadsheets via its export script (see HANDOVER.md, "Belt exam practice").
//
// HOW TO EDIT TEXT: change the wording between the quotes, in both languages.
// Keep words in {curly brackets} as they are: the page fills them in.

export type PracticeLang = 'en' | 'de';

/** Belt colours for the little belt drawings (main colour + stripe). */
export const beltColours: Record<number, { main: string; stripe?: string }> = {
  9: { main: '#f8f8f8', stripe: '#facc15' },
  8: { main: '#facc15' },
  7: { main: '#facc15', stripe: '#16a34a' },
  6: { main: '#16a34a' },
  5: { main: '#16a34a', stripe: '#2563eb' },
  4: { main: '#2563eb' },
  3: { main: '#2563eb', stripe: '#dc2626' },
  2: { main: '#dc2626' },
  1: { main: '#dc2626', stripe: '#141414' },
};

export const practiceText = {
  en: {
    title: 'Belt exam practice',
    intro:
      'Practise for your belt exam quiz. Choose the belt you are testing for, answer the questions and see the right answer straight away.',
    otherLang: 'Auf Deutsch üben',
    noScript: 'This practice quiz needs JavaScript switched on in your browser.',

    pickBelt: 'Which belt is your exam for?',
    pickHint: 'Choose the belt you want to get, not the one you have now. Not sure? Ask your instructor.',
    changeBelt: 'Change belt',

    known: 'You know {k} of {n} questions for this exam.',
    savedHere: 'Your progress is saved on this device only.',
    resetProgress: 'Start again from zero',
    resetConfirm: 'Forget which questions you already know for this belt?',

    howMany: 'How many questions?',
    all: 'All',
    which: 'Which questions?',
    scopeAll: 'Everything for this exam ({n})',
    scopeNew: 'Only what is new for this belt ({n})',
    scopeHelp: 'The real quiz also asks about the earlier belts.',
    start: 'Start practising',
    study: 'Read all questions and answers',

    questionOf: 'Question {i} of {n}',
    quit: 'Stop',
    correct: 'Correct, well done!',
    wrong: 'Not quite. The right answer is:',
    next: 'Next question',
    finish: 'See my score',

    score: 'You got {s} out of {n} right',
    passNote: 'In the real quiz you need 80% (16 out of 20) to pass.',
    great: 'Great work, that would be a pass!',
    keepGoing: 'Keep practising, you are getting there!',
    perfect: 'Perfect score!',
    mistakesTitle: 'Questions to practise again',
    yourAnswer: 'Your answer:',
    rightAnswer: 'Right answer:',
    retryMistakes: 'Practise my mistakes',
    again: 'New round',

    studyTitle: 'All questions and answers',
    studyIntro: 'Read through these, then try a practice round.',
    back: '← Back',

    belts: {
      9: 'White belt with a yellow stripe',
      8: 'Yellow belt',
      7: 'Yellow belt with a green stripe',
      6: 'Green belt',
      5: 'Green belt with a blue stripe',
      4: 'Blue belt',
      3: 'Blue belt with a red stripe',
      2: 'Red belt',
      1: 'Red belt with a black stripe',
    } as Record<number, string>,

    categories: {
      vocabulary: 'Vocabulary',
      technique_name: 'Technique names',
      technique_execution: 'Doing the techniques',
      numbers: 'Numbers',
      poomsae: 'Poomsae',
      philosophy: 'Philosophy',
      command: 'Commands',
      stance: 'Stances',
      competition: 'Competition',
      history: 'History',
      etiquette: 'Etiquette',
    } as Record<string, string>,
  },

  de: {
    title: 'Gürtelprüfung üben',
    intro:
      'Übe für das Quiz zu deiner Gürtelprüfung. Wähle den Gürtel, für den du die Prüfung machst, beantworte die Fragen und sieh sofort die richtige Antwort.',
    otherLang: 'Practise in English',
    noScript: 'Für dieses Übungsquiz muss JavaScript im Browser eingeschaltet sein.',

    pickBelt: 'Für welchen Gürtel ist deine Prüfung?',
    pickHint: 'Wähle den Gürtel, den du bekommen möchtest, nicht den, den du jetzt hast. Nicht sicher? Frag deinen Trainer.',
    changeBelt: 'Gürtel ändern',

    known: 'Du kennst {k} von {n} Fragen für diese Prüfung.',
    savedHere: 'Dein Fortschritt wird nur auf diesem Gerät gespeichert.',
    resetProgress: 'Wieder bei null anfangen',
    resetConfirm: 'Vergessen, welche Fragen du für diesen Gürtel schon kennst?',

    howMany: 'Wie viele Fragen?',
    all: 'Alle',
    which: 'Welche Fragen?',
    scopeAll: 'Alles für diese Prüfung ({n})',
    scopeNew: 'Nur das Neue für diesen Gürtel ({n})',
    scopeHelp: 'Das echte Quiz fragt auch Stoff von früheren Gürteln ab.',
    start: 'Üben starten',
    study: 'Alle Fragen und Antworten lesen',

    questionOf: 'Frage {i} von {n}',
    quit: 'Beenden',
    correct: 'Richtig, super!',
    wrong: 'Leider falsch. Die richtige Antwort ist:',
    next: 'Nächste Frage',
    finish: 'Ergebnis anzeigen',

    score: 'Du hast {s} von {n} richtig',
    passNote: 'Im echten Quiz brauchst du 80 % (16 von 20), um zu bestehen.',
    great: 'Super, damit würdest du bestehen!',
    keepGoing: 'Weiter üben, du schaffst das!',
    perfect: 'Alles richtig!',
    mistakesTitle: 'Diese Fragen nochmal üben',
    yourAnswer: 'Deine Antwort:',
    rightAnswer: 'Richtige Antwort:',
    retryMistakes: 'Meine Fehler üben',
    again: 'Neue Runde',

    studyTitle: 'Alle Fragen und Antworten',
    studyIntro: 'Lies sie durch und probiere dann eine Übungsrunde.',
    back: '← Zurück',

    belts: {
      9: 'Weiß-gelber Gürtel',
      8: 'Gelber Gürtel',
      7: 'Gelb-grüner Gürtel',
      6: 'Grüner Gürtel',
      5: 'Grün-blauer Gürtel',
      4: 'Blauer Gürtel',
      3: 'Blau-roter Gürtel',
      2: 'Roter Gürtel',
      1: 'Rot-schwarzer Gürtel',
    } as Record<number, string>,

    categories: {
      vocabulary: 'Vokabeln',
      technique_name: 'Technik-Namen',
      technique_execution: 'Technik-Ausführung',
      numbers: 'Zahlen',
      poomsae: 'Poomsae',
      philosophy: 'Philosophie',
      command: 'Kommandos',
      stance: 'Stellungen',
      competition: 'Wettkampf',
      history: 'Geschichte',
      etiquette: 'Etikette',
    } as Record<string, string>,
  },
} as const;
