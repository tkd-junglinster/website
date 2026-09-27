// Longer-form page content (lists, tables, multi-paragraph text).
//
// Short labels, navigation and the homepage hero live in `ui.ts`.
// This file holds the richer content for the Join, Training and About pages,
// plus the homepage news banner — anything that is a list, a table or more
// than a sentence or two.
//
// HOW TO EDIT TEXT:
//   - Find the page (home / join / training / about) and the field you want.
//   - Edit the text for each of the three languages: fr, en, de.
//   - Keep the same shape (the same fields and list lengths) in all three.
//   - English is the default language; if something is missing the English
//     text is used as a fallback.
//
// Content sourced from the previous site (tkd-junglinster.lu), June 2026.

import type { Lang } from './ui';

// Shared external links and contact details (the same in every language).
export const links = {
  // SPOND sign-up forms, one per group (Draachen has two: young people and
  // adults). Each group/season has its own form, so check these are the right
  // ones whenever `registrationOpen` is switched back on. Which of them are
  // shown on the Join page is set by `join.signupForms` below.
  // Currently: 2026/27 season.
  spond: {
    tigeren:
      'https://club.spond.com/landing/signup/tkdjunglinster/form/21544B5262F34BC798F71A3AA682DBFE',
    kobraen:
      'https://club.spond.com/landing/signup/tkdjunglinster/form/9CCC51F5983C4A91AA3152A2CACD68A5',
    draachenYouth:
      'https://club.spond.com/landing/signup/tkdjunglinster/form/52334C03CB844B62AEE4C17B50B0FAB8',
    draachenAdults:
      'https://club.spond.com/landing/signup/tkdjunglinster/form/82FE84FF83C04448A43AA81D2B10B2CD',
  },
  medical: 'https://sports.public.lu/fr/programs/medico-sportif.html',
  opFreinenMap: 'https://maps.app.goo.gl/58qX6RDSrLi1TZf38',
  lensterLyceeMap:
    'https://www.google.com/maps/search/?api=1&query=L%C3%ABnster%20Lyc%C3%A9e%20Junglinster',
  email: 'info@tkd-junglinster.lu',
} as const;

/**
 * Master switch for new-member sign-ups.
 *
 * Set to `true` when registration opens (around August) and back to `false`
 * when the club is full again. This single flag controls every "Join us" /
 * sign-up button across the site (home hero, home "Join the club" section, and
 * the Join page). The friendly welcome text stays the same in both states.
 *
 * IMPORTANT: the flag only turns the buttons on — it does not say *who* may
 * sign up. Which groups are open is stated in three places (all three
 * languages): `home.newsBanner`, `home.season.body` and `join.intro`, and the
 * Join page shows one button per entry in `join.signupForms`. Update all of
 * those when the open groups change; they currently cover all three groups
 * (Tigeren, Kobraen and Draachen).
 */
export const registrationOpen = true;

interface Fee {
  label: string;
  amount: string;
}
interface Stat {
  /** Short headline, e.g. "Since 2000" or "80+". */
  stat: string;
  /** Supporting line under the headline. */
  label: string;
}
interface SeasonBlock {
  title: string;
  body: string;
  /** Shown when registration is closed, in place of the sign-up button. */
  closedNote: string;
}
interface NamedItem {
  name: string;
  desc: string;
}
interface SignupForm extends NamedItem {
  /** Which SPOND form in `links.spond` the button opens. */
  form: keyof typeof links.spond;
}
interface TimetableRow {
  day: string;
  venue: string;
  /** One entry per session, time first (e.g. "18:00–19:00 Poomsae"). */
  sessions: string[];
}
interface Venue {
  name: string;
  desc: string;
  /** Optional Google Maps link. */
  map?: string;
}

interface PageContent {
  home: {
    newsBanner: string;
    heroStatusClosed: string;
    season: SeasonBlock;
    facts: Stat[];
  };
  join: {
    intro: string;
    signupTitle: string;
    signupBody: string;
    signupButton: string;
    /** One sign-up button per open form, in the order listed. */
    signupForms: SignupForm[];
    signupClosed: string;
    feesTitle: string;
    fees: Fee[];
    feesNote: string;
    medicalTitle: string;
    medicalBody: string;
    medicalLink: string;
    ageTitle: string;
    ageBody: string;
    rulesTitle: string;
    rulesBody: string;
    rulesLink: string;
    photosLink: string;
    liability: string;
    contactTitle: string;
    contactBody: string;
  };
  training: {
    intro: string;
    groupsTitle: string;
    groups: NamedItem[];
    timetableTitle: string;
    colDay: string;
    colVenue: string;
    colSessions: string;
    timetable: TimetableRow[];
    venuesTitle: string;
    venues: Venue[];
    mapLabel: string;
  };
  about: {
    intro: string;
    storyTitle: string;
    story: string[];
    virtuesTitle: string;
    virtues: NamedItem[];
    rulesTitle: string;
    rulesIntro: string;
    rules: string[];
    photosTitle: string;
    photosIntro: string;
    /** What consenting to photos actually covers — shown as a list. */
    photos: string[];
  };
}

export const content: Record<Lang, PageContent> = {
  en: {
    home: {
      newsBanner:
        'Registrations for the 2026/27 season are open for all our groups: Tigeren (ages 6–8), Kobraen (ages 9–11) and Draachen (ages 12 and up, including adults).',
      heroStatusClosed: 'Sign-ups open in August',
      season: {
        title: 'Join the club',
        body: 'We’re a friendly, established club and we welcome new members every year. Sign-ups for the 2026/27 season are open now for all our groups: Tigeren (ages 6–8), Kobraen (ages 9–11) and Draachen (ages 12 and up, including adults). The season started on 3 September, and everyone who joins gets 3 free trial sessions to try us out.',
        closedNote:
          'Registrations for the 2026/27 season aren’t open yet — they open in August 2026. Get in touch any time and we’ll let you know when places are available:',
      },
      facts: [
        { stat: 'Since 2000', label: '25+ years of Taekwondo in Junglinster' },
        { stat: 'Licensed', label: 'Coaches licensed by the Luxembourg Taekwondo Federation' },
        { stat: '80+', label: 'Members, from age 6 to adult' },
      ],
    },
    join: {
      intro:
        'Each year we welcome new members to the club. Sign-ups for the 2026/27 season are open now for all our groups: Tigeren (ages 6–8), Kobraen (ages 9–11) and Draachen (ages 12 and up, including adults). The season started on 3 September, and everyone who joins gets 3 free trial sessions to try us out.',
      signupTitle: 'How to sign up',
      signupBody:
        'Registration is handled through SPOND. Choose the form for your group below, then create your account and complete the sign-up form.',
      signupButton: 'Sign up on SPOND',
      signupForms: [
        { form: 'tigeren', name: 'Tigeren', desc: 'Children, ages 6–8' },
        { form: 'kobraen', name: 'Kobraen', desc: 'Children, ages 9–11' },
        { form: 'draachenYouth', name: 'Draachen', desc: 'Young people, ages 12–16' },
        { form: 'draachenAdults', name: 'Draachen', desc: 'Adults, 17 and over' },
      ],
      signupClosed:
        'Registrations for the 2026/27 season open in August 2026. Get in touch and we’ll let you know as soon as places are available:',
      feesTitle: 'Membership fees',
      fees: [
        { label: 'Annual membership (school year)', amount: '€320' },
        { label: 'LTF license incl. insurance (each calendar year)', amount: '€30' },
      ],
      feesNote: 'The annual fee and the license fee cannot be reimbursed.',
      medicalTitle: 'Sports medical check',
      medicalBody:
        'A sports medical check (contrôle médico-sportif) is mandatory for athletes obtaining or renewing a federation license. The first examination is required at age 7, then at ages 12, 15, 20, 30, 40 and 50.',
      medicalLink: 'Book a medical appointment',
      ageTitle: 'Minimum age',
      ageBody:
        'The minimum age is 6.',
      rulesTitle: 'Club rules and photos',
      rulesBody:
        'Before you sign up, please read our dojang etiquette — the few simple rules every member follows — and how we use photos of our members. The SPOND form asks you to give or refuse photo consent.',
      rulesLink: 'Club rules',
      photosLink: 'How we use photos',
      liability: 'All participants take part in our sessions at their own risk.',
      contactTitle: 'Questions?',
      contactBody: 'Get in touch with the board at',
    },
    training: {
      intro:
        'We train several groups by age and level in Junglinster. Below are our groups and the weekly timetable.',
      groupsTitle: 'Our groups',
      groups: [
        { name: 'Tigeren', desc: 'Children, ages 6–8' },
        { name: 'Kobraen', desc: 'Children, ages 9–11' },
        { name: 'Draachen', desc: 'Teenagers and adults, 12 and up' },
      ],
      timetableTitle: 'Weekly timetable',
      colDay: 'Day',
      colVenue: 'Venue',
      colSessions: 'Sessions',
      timetable: [
        // No Monday training at the moment (September 2026). To bring it back,
        // remove the // from these lines and from the Lënster Lycée venue below.
        // {
        //   day: 'Monday',
        //   venue: 'Lënster Lycée',
        //   sessions: ['18:00–19:00 Poomsae', '19:00–20:00 Body Combat'],
        // },
        {
          day: 'Tuesday',
          venue: 'Op Freinen',
          sessions: [
            '17:00–18:00 Tigeren',
            '18:00–19:00 Kobraen',
            '19:00–21:00 Draachen',
          ],
        },
        {
          day: 'Thursday',
          venue: 'Op Freinen',
          sessions: [
            '17:00–18:00 Tigeren',
            '18:00–19:00 Kobraen',
            '19:00–20:30 Draachen',
          ],
        },
        {
          day: 'Saturday',
          venue: 'Op Freinen',
          sessions: ['10:00–12:00 Kyorugi Competitors'],
        },
      ],
      venuesTitle: 'Where we train',
      venues: [
        {
          name: 'Op Freinen',
          desc: 'Main training hall (Tuesday, Thursday, Saturday).',
          map: links.opFreinenMap,
        },
        // {
        //   name: 'Lënster Lycée',
        //   desc: 'Monday sessions.',
        //   map: links.lensterLyceeMap,
        // },
      ],
      mapLabel: 'Open in Google Maps',
    },
    about: {
      intro:
        'TKD Junglinster is a Taekwondo club in Junglinster, Luxembourg, welcoming children and adults of all levels. Taekwondo is more than a sport: it builds discipline, respect and self-confidence. These values guide everything we do in the dojang.',
      storyTitle: 'Our story',
      story: [
        'The club was founded in Junglinster in April 2000 by a small group of enthusiastic athletes. What began as a modest experiment has grown into an established martial arts community, with members ranging from children aged 6 to adults, of all ages and levels.',
        'Training takes place up to three days a week across multiple groups, structured to suit different ages and abilities. We train in the “op Fréinen” sports hall in Junglinster.',
        'Belt gradings are held twice a year, giving members a regular opportunity to demonstrate their progress.',
        'Our programme is grounded in World Taekwondo and Kukkiwon tradition. Sessions cover technique, fitness, body control, and discipline, with regular work on self-defence, Kyorugi, one-step Kyorugi, and Poomsae.',
        'Beyond training, the club organises social events and camps throughout the season. We take pride in the atmosphere we have built: one that is welcoming, serious about the art, and genuinely enjoyable to be part of.',
        'We expect all members to conduct themselves with respect toward fellow athletes, coaches, and the spirit of the martial art. Anyone who fails to do so will not remain a member of the club.',
      ],
      virtuesTitle: 'The five virtues',
      virtues: [
        { name: 'Perseverance', desc: 'Enduring physical and mental challenges and never giving up.' },
        { name: 'Courage', desc: 'Facing difficult opponents and our own limits.' },
        { name: 'Courtesy', desc: 'Combining humility with respect for others.' },
        { name: 'Justice', desc: 'Caring for others before ourselves.' },
        { name: 'Volunteering', desc: 'Supporting and serving others, in the club and beyond.' },
      ],
      rulesTitle: 'Dojang etiquette',
      rulesIntro:
        'A few simple rules keep our dojang safe and respectful for everyone:',
      rules: [
        'Arrive 5 minutes early — our sessions start on time.',
        'Bow when you enter and leave the dojang.',
        'Greet your training partners and coaches.',
        'No jewelry of any kind — this applies especially to piercings.',
        'Tie up long hair.',
        'No swearing — the dojang is a place of respect.',
        'Wear a clean, pressed dobok (uniform).',
        'Train barefoot or in taekwondo shoes — no ordinary sneakers, they cause injuries.',
      ],
      photosTitle: 'Photos and video',
      photosIntro:
        'We take photos and short videos at training, gradings, competitions, camps and club events. When you sign up on SPOND you are asked whether you consent to us using them. This is what that covers:',
      photos: [
        'We publish them on this website and on the club’s Facebook and Instagram pages, to show what the club does and to celebrate our members’ achievements.',
        'Occasionally the commune of Junglinster may use a club photo in its own publications.',
        'For members under 18, a parent or guardian gives consent on their behalf.',
      ],
    },
  },

  fr: {
    home: {
      newsBanner:
        'Les inscriptions pour la saison 2026/27 sont ouvertes pour tous nos groupes : Tigeren (6 à 8 ans), Kobraen (9 à 11 ans) et Draachen (dès 12 ans, adultes compris).',
      heroStatusClosed: 'Inscriptions en août',
      season: {
        title: 'Rejoindre le club',
        body: 'Nous sommes un club convivial et établi, et nous accueillons de nouveaux membres chaque année. Les inscriptions pour la saison 2026/27 sont ouvertes pour tous nos groupes : Tigeren (6 à 8 ans), Kobraen (9 à 11 ans) et Draachen (dès 12 ans, adultes compris). La saison a commencé le 3 septembre et chaque nouveau membre bénéficie de 3 séances d’essai gratuites pour nous découvrir.',
        closedNote:
          'Les inscriptions pour la saison 2026/27 ne sont pas encore ouvertes — elles ouvriront en août 2026. Contactez-nous à tout moment et nous vous préviendrons dès que des places seront disponibles :',
      },
      facts: [
        { stat: 'Depuis 2000', label: 'Plus de 25 ans de Taekwondo à Junglinster' },
        { stat: 'Diplômés', label: 'Entraîneurs licenciés par la Luxembourg Taekwondo Federation' },
        { stat: '80+', label: 'Membres, dès 6 ans et adultes' },
      ],
    },
    join: {
      intro:
        'Chaque année, nous accueillons de nouveaux membres au club. Les inscriptions pour la saison 2026/27 sont ouvertes pour tous nos groupes : Tigeren (6 à 8 ans), Kobraen (9 à 11 ans) et Draachen (dès 12 ans, adultes compris). La saison a commencé le 3 septembre et chaque nouveau membre bénéficie de 3 séances d’essai gratuites pour nous découvrir.',
      signupTitle: 'Comment s’inscrire',
      signupBody:
        'Les inscriptions se font via SPOND. Choisissez ci-dessous le formulaire de votre groupe, puis créez votre compte et remplissez le formulaire d’inscription.',
      signupButton: 'S’inscrire sur SPOND',
      signupForms: [
        { form: 'tigeren', name: 'Tigeren', desc: 'Enfants, 6–8 ans' },
        { form: 'kobraen', name: 'Kobraen', desc: 'Enfants, 9–11 ans' },
        { form: 'draachenYouth', name: 'Draachen', desc: 'Jeunes, 12–16 ans' },
        { form: 'draachenAdults', name: 'Draachen', desc: 'Adultes, 17 ans et plus' },
      ],
      signupClosed:
        'Les inscriptions pour la saison 2026/27 ouvriront en août 2026. Contactez-nous et nous vous préviendrons dès que des places seront disponibles :',
      feesTitle: 'Cotisations',
      fees: [
        { label: 'Cotisation annuelle (année scolaire)', amount: '320 €' },
        { label: 'Licence LTF avec assurance (chaque année civile)', amount: '30 €' },
      ],
      feesNote:
        'La cotisation annuelle ainsi que la licence ne sont pas remboursables.',
      medicalTitle: 'Contrôle médico-sportif',
      medicalBody:
        'Un contrôle médico-sportif est obligatoire pour les athlètes qui obtiennent ou renouvellent une licence fédérale. Le premier examen est requis à 7 ans, puis à 12, 15, 20, 30, 40 et 50 ans.',
      medicalLink: 'Prendre un rendez-vous médical',
      ageTitle: 'Âge minimum',
      ageBody:
        'L’âge minimum est de 6 ans.',
      rulesTitle: 'Règles du club et photos',
      rulesBody:
        'Avant de vous inscrire, merci de lire notre étiquette du dojang — les quelques règles simples que chaque membre respecte — ainsi que notre utilisation des photos de nos membres. Le formulaire SPOND vous demandera d’accepter ou de refuser le consentement photo.',
      rulesLink: 'Règles du club',
      photosLink: 'Notre utilisation des photos',
      liability:
        'Tous les participants prennent part à nos séances à leurs propres risques.',
      contactTitle: 'Des questions ?',
      contactBody: 'Contactez le comité à l’adresse',
    },
    training: {
      intro:
        'Nous entraînons plusieurs groupes selon l’âge et le niveau, à Junglinster. Voici nos groupes et l’horaire hebdomadaire.',
      groupsTitle: 'Nos groupes',
      groups: [
        { name: 'Tigeren', desc: 'Enfants, 6–8 ans' },
        { name: 'Kobraen', desc: 'Enfants, 9–11 ans' },
        { name: 'Draachen', desc: 'Adolescents et adultes, 12 ans et plus' },
      ],
      timetableTitle: 'Horaire hebdomadaire',
      colDay: 'Jour',
      colVenue: 'Lieu',
      colSessions: 'Séances',
      timetable: [
        // Pas d'entraînement le lundi pour le moment (voir la version anglaise).
        // {
        //   day: 'Lundi',
        //   venue: 'Lënster Lycée',
        //   sessions: ['18:00–19:00 Poomsae', '19:00–20:00 Body Combat'],
        // },
        {
          day: 'Mardi',
          venue: 'Op Freinen',
          sessions: [
            '17:00–18:00 Tigeren',
            '18:00–19:00 Kobraen',
            '19:00–21:00 Draachen',
          ],
        },
        {
          day: 'Jeudi',
          venue: 'Op Freinen',
          sessions: [
            '17:00–18:00 Tigeren',
            '18:00–19:00 Kobraen',
            '19:00–20:30 Draachen',
          ],
        },
        {
          day: 'Samedi',
          venue: 'Op Freinen',
          sessions: ['10:00–12:00 Compétiteurs Kyorugi'],
        },
      ],
      venuesTitle: 'Où nous nous entraînons',
      venues: [
        {
          name: 'Op Freinen',
          desc: 'Salle d’entraînement principale (mardi, jeudi, samedi).',
          map: links.opFreinenMap,
        },
        // {
        //   name: 'Lënster Lycée',
        //   desc: 'Séances du lundi.',
        //   map: links.lensterLyceeMap,
        // },
      ],
      mapLabel: 'Ouvrir dans Google Maps',
    },
    about: {
      intro:
        'Le TKD Junglinster est un club de Taekwondo à Junglinster, au Luxembourg, ouvert aux enfants et aux adultes de tous niveaux. Le Taekwondo est plus qu’un sport : il développe la discipline, le respect et la confiance en soi. Ces valeurs guident tout ce que nous faisons dans le dojang.',
      storyTitle: 'Notre histoire',
      story: [
        'Le club a été fondé à Junglinster en avril 2000 par un petit groupe de sportifs passionnés. Ce qui a commencé comme une modeste expérience est devenu une communauté d’arts martiaux bien établie, avec des membres allant des enfants à partir de 6 ans jusqu’aux adultes, de tous âges et de tous niveaux.',
        'Les entraînements ont lieu jusqu’à trois jours par semaine, répartis en plusieurs groupes structurés selon l’âge et le niveau. Nous nous entraînons dans la salle sportive « op Fréinen » à Junglinster.',
        'Les passages de ceinture ont lieu deux fois par an, offrant aux membres l’occasion de démontrer régulièrement leurs progrès.',
        'Notre programme s’inscrit dans la tradition de World Taekwondo et du Kukkiwon. Les séances couvrent la technique, la condition physique, la maîtrise du corps et la discipline, avec un travail régulier sur la self-défense, le Kyorugi, le Kyorugi en un pas et le Poomsae.',
        'Au-delà de l’entraînement, le club organise des événements sociaux et des stages tout au long de la saison. Nous sommes fiers de l’atmosphère que nous avons construite : un environnement accueillant, sérieux dans sa pratique des arts martiaux, et où il fait vraiment bon se retrouver.',
        'Nous attendons de tous les membres qu’ils fassent preuve de respect envers leurs camarades, les entraîneurs et l’esprit de l’art martial. Toute personne ne respectant pas ces valeurs ne pourra pas rester membre du club.',
      ],
      virtuesTitle: 'Les cinq vertus',
      virtues: [
        { name: 'Persévérance', desc: 'Endurer les défis physiques et mentaux et ne jamais abandonner.' },
        { name: 'Courage', desc: 'Affronter des adversaires difficiles et ses propres limites.' },
        { name: 'Courtoisie', desc: 'Allier l’humilité au respect des autres.' },
        { name: 'Justice', desc: 'Se soucier des autres avant soi-même.' },
        { name: 'Bénévolat', desc: 'Soutenir et servir les autres, au club et au-delà.' },
      ],
      rulesTitle: 'Étiquette du dojang',
      rulesIntro:
        'Quelques règles simples permettent de garder notre dojang sûr et respectueux pour tous :',
      rules: [
        'Arrivez 5 minutes en avance — nos séances commencent à l’heure.',
        'Saluez en entrant et en sortant du dojang.',
        'Saluez vos partenaires d’entraînement et vos entraîneurs.',
        'Aucun bijou — cela vaut tout particulièrement pour les piercings.',
        'Attachez les cheveux longs.',
        'Pas de grossièretés — le dojang est un lieu de respect.',
        'Portez un dobok (tenue) propre et repassé.',
        'Entraînez-vous pieds nus ou en chaussures de taekwondo — pas de baskets ordinaires, elles provoquent des blessures.',
      ],
      photosTitle: 'Photos et vidéos',
      photosIntro:
        'Nous prenons des photos et de courtes vidéos lors des entraînements, des passages de grade, des compétitions, des stages et des événements du club. Lors de l’inscription sur SPOND, il vous est demandé si vous consentez à leur utilisation. Voici ce que cela couvre :',
      photos: [
        'Nous les publions sur ce site ainsi que sur les pages Facebook et Instagram du club, pour montrer la vie du club et mettre en valeur les réussites de nos membres.',
        'Occasionnellement, la commune de Junglinster peut utiliser une photo du club dans ses propres publications.',
        'Pour les membres de moins de 18 ans, le consentement est donné par un parent ou un tuteur.',
      ],
    },
  },

  de: {
    home: {
      newsBanner:
        'Die Anmeldung für die Saison 2026/27 ist für alle unsere Gruppen geöffnet: Tigeren (6 bis 8 Jahre), Kobraen (9 bis 11 Jahre) und Draachen (ab 12 Jahren, auch Erwachsene).',
      heroStatusClosed: 'Anmeldung im August',
      season: {
        title: 'Dem Verein beitreten',
        body: 'Wir sind ein freundlicher, etablierter Verein und heißen jedes Jahr neue Mitglieder willkommen. Die Anmeldung für die Saison 2026/27 ist für alle unsere Gruppen geöffnet: Tigeren (6 bis 8 Jahre), Kobraen (9 bis 11 Jahre) und Draachen (ab 12 Jahren, auch Erwachsene). Die Saison hat am 3. September begonnen, und jedes neue Mitglied erhält 3 kostenlose Schnuppertrainings, um uns kennenzulernen.',
        closedNote:
          'Die Anmeldung für die Saison 2026/27 ist noch nicht geöffnet — sie beginnt im August 2026. Melden Sie sich jederzeit bei uns, und wir informieren Sie, sobald Plätze verfügbar sind:',
      },
      facts: [
        { stat: 'Seit 2000', label: 'Über 25 Jahre Taekwondo in Junglinster' },
        { stat: 'Lizenziert', label: 'Trainer lizenziert von der Luxembourg Taekwondo Federation' },
        { stat: '80+', label: 'Mitglieder, ab 6 Jahren bis Erwachsene' },
      ],
    },
    join: {
      intro:
        'Jedes Jahr heißen wir neue Mitglieder im Verein willkommen. Die Anmeldung für die Saison 2026/27 ist für alle unsere Gruppen geöffnet: Tigeren (6 bis 8 Jahre), Kobraen (9 bis 11 Jahre) und Draachen (ab 12 Jahren, auch Erwachsene). Die Saison hat am 3. September begonnen, und jedes neue Mitglied erhält 3 kostenlose Schnuppertrainings, um uns kennenzulernen.',
      signupTitle: 'So melden Sie sich an',
      signupBody:
        'Die Anmeldung erfolgt über SPOND. Wählen Sie unten das Formular für Ihre Gruppe, erstellen Sie dann Ihr Konto und füllen Sie das Anmeldeformular aus.',
      signupButton: 'Auf SPOND anmelden',
      signupForms: [
        { form: 'tigeren', name: 'Tigeren', desc: 'Kinder, 6–8 Jahre' },
        { form: 'kobraen', name: 'Kobraen', desc: 'Kinder, 9–11 Jahre' },
        { form: 'draachenYouth', name: 'Draachen', desc: 'Jugendliche, 12–16 Jahre' },
        { form: 'draachenAdults', name: 'Draachen', desc: 'Erwachsene, ab 17 Jahren' },
      ],
      signupClosed:
        'Die Anmeldung für die Saison 2026/27 beginnt im August 2026. Melden Sie sich bei uns, und wir informieren Sie, sobald Plätze verfügbar sind:',
      feesTitle: 'Mitgliedsbeiträge',
      fees: [
        { label: 'Jahresbeitrag (Schuljahr)', amount: '320 €' },
        { label: 'LTF-Lizenz inkl. Versicherung (jedes Kalenderjahr)', amount: '30 €' },
      ],
      feesNote:
        'Der Jahresbeitrag sowie die Lizenzgebühr können nicht erstattet werden.',
      medicalTitle: 'Sportmedizinische Untersuchung',
      medicalBody:
        'Eine sportmedizinische Untersuchung (contrôle médico-sportif) ist für Athleten verpflichtend, die eine Verbandslizenz erhalten oder verlängern. Die erste Untersuchung ist mit 7 Jahren erforderlich, danach mit 12, 15, 20, 30, 40 und 50 Jahren.',
      medicalLink: 'Einen medizinischen Termin buchen',
      ageTitle: 'Mindestalter',
      ageBody:
        'Das Mindestalter beträgt 6 Jahre.',
      rulesTitle: 'Vereinsregeln und Fotos',
      rulesBody:
        'Bitte lesen Sie vor der Anmeldung unsere Dojang-Etikette — die wenigen einfachen Regeln, an die sich jedes Mitglied hält — und wie wir Fotos unserer Mitglieder verwenden. Im SPOND-Formular werden Sie gebeten, die Fotoeinwilligung zu erteilen oder abzulehnen.',
      rulesLink: 'Vereinsregeln',
      photosLink: 'Wie wir Fotos verwenden',
      liability:
        'Alle Teilnehmer nehmen auf eigene Gefahr an unseren Einheiten teil.',
      contactTitle: 'Fragen?',
      contactBody: 'Wenden Sie sich an den Vorstand unter',
    },
    training: {
      intro:
        'Wir trainieren mehrere Gruppen nach Alter und Niveau in Junglinster. Nachfolgend finden Sie unsere Gruppen und den Wochenplan.',
      groupsTitle: 'Unsere Gruppen',
      groups: [
        { name: 'Tigeren', desc: 'Kinder, 6–8 Jahre' },
        { name: 'Kobraen', desc: 'Kinder, 9–11 Jahre' },
        { name: 'Draachen', desc: 'Jugendliche und Erwachsene, ab 12 Jahren' },
      ],
      timetableTitle: 'Wochenplan',
      colDay: 'Tag',
      colVenue: 'Ort',
      colSessions: 'Einheiten',
      timetable: [
        // Derzeit kein Training am Montag (siehe englische Version).
        // {
        //   day: 'Montag',
        //   venue: 'Lënster Lycée',
        //   sessions: ['18:00–19:00 Poomsae', '19:00–20:00 Body Combat'],
        // },
        {
          day: 'Dienstag',
          venue: 'Op Freinen',
          sessions: [
            '17:00–18:00 Tigeren',
            '18:00–19:00 Kobraen',
            '19:00–21:00 Draachen',
          ],
        },
        {
          day: 'Donnerstag',
          venue: 'Op Freinen',
          sessions: [
            '17:00–18:00 Tigeren',
            '18:00–19:00 Kobraen',
            '19:00–20:30 Draachen',
          ],
        },
        {
          day: 'Samstag',
          venue: 'Op Freinen',
          sessions: ['10:00–12:00 Kyorugi-Wettkämpfer'],
        },
      ],
      venuesTitle: 'Wo wir trainieren',
      venues: [
        {
          name: 'Op Freinen',
          desc: 'Haupttrainingshalle (Dienstag, Donnerstag, Samstag).',
          map: links.opFreinenMap,
        },
        // {
        //   name: 'Lënster Lycée',
        //   desc: 'Montagseinheiten.',
        //   map: links.lensterLyceeMap,
        // },
      ],
      mapLabel: 'In Google Maps öffnen',
    },
    about: {
      intro:
        'Der TKD Junglinster ist ein Taekwondo-Verein in Junglinster, Luxemburg, der Kinder und Erwachsene aller Niveaus willkommen heißt. Taekwondo ist mehr als ein Sport: Es fördert Disziplin, Respekt und Selbstvertrauen. Diese Werte leiten alles, was wir im Dojang tun.',
      storyTitle: 'Unsere Geschichte',
      story: [
        'Der Verein wurde im April 2000 in Junglinster von einer kleinen Gruppe begeisterter Sportler gegründet. Was als bescheidenes Experiment begann, hat sich zu einer etablierten Kampfsportgemeinschaft entwickelt, mit Mitgliedern von Kindern ab 6 Jahren bis hin zu Erwachsenen aller Altersgruppen und Niveaus.',
        'Das Training findet an bis zu drei Tagen pro Woche in mehreren Gruppen statt, die nach Alter und Können strukturiert sind. Wir trainieren in der Sporthalle „op Fréinen“ in Junglinster.',
        'Gürtelprüfungen werden zweimal jährlich abgehalten und geben den Mitgliedern regelmäßig die Möglichkeit, ihre Fortschritte unter Beweis zu stellen.',
        'Unser Programm basiert auf der Tradition von World Taekwondo und Kukkiwon. Die Trainingseinheiten umfassen Technik, Kondition, Körperbeherrschung und Disziplin, mit regelmäßiger Arbeit an Selbstverteidigung, Kyorugi, Ein-Schritt-Kyorugi und Poomsae.',
        'Neben dem Training organisiert der Verein während der Saison gesellschaftliche Veranstaltungen und Camps. Wir sind stolz auf die Atmosphäre, die wir aufgebaut haben: eine Gemeinschaft, die offen und herzlich ist, die Kampfkunst ernst nimmt und in der man wirklich gerne dabei ist.',
        'Wir erwarten von allen Mitgliedern, dass sie ihren Mitsportlern, den Trainern und dem Geist der Kampfkunst gegenüber respektvoll auftreten. Wer dem nicht nachkommt, wird den Verein verlassen müssen.',
      ],
      virtuesTitle: 'Die fünf Tugenden',
      virtues: [
        { name: 'Ausdauer', desc: 'Körperliche und geistige Herausforderungen meistern und niemals aufgeben.' },
        { name: 'Mut', desc: 'Schwierigen Gegnern und den eigenen Grenzen begegnen.' },
        { name: 'Höflichkeit', desc: 'Demut mit Respekt für andere verbinden.' },
        { name: 'Gerechtigkeit', desc: 'Sich um andere kümmern, bevor man an sich selbst denkt.' },
        { name: 'Engagement', desc: 'Andere unterstützen und ihnen dienen, im Verein und darüber hinaus.' },
      ],
      rulesTitle: 'Dojang-Etikette',
      rulesIntro:
        'Ein paar einfache Regeln sorgen dafür, dass unser Dojang für alle sicher und respektvoll bleibt:',
      rules: [
        'Kommen Sie 5 Minuten früher — unsere Einheiten beginnen pünktlich.',
        'Verbeugen Sie sich beim Betreten und Verlassen des Dojang.',
        'Begrüßen Sie Ihre Trainingspartner und Trainer.',
        'Kein Schmuck jeglicher Art — das gilt besonders für Piercings.',
        'Binden Sie lange Haare zusammen.',
        'Kein Fluchen — das Dojang ist ein Ort des Respekts.',
        'Tragen Sie einen sauberen, gebügelten Dobok (Anzug).',
        'Trainieren Sie barfuß oder in Taekwondo-Schuhen — keine normalen Turnschuhe, sie führen zu Verletzungen.',
      ],
      photosTitle: 'Fotos und Videos',
      photosIntro:
        'Wir machen Fotos und kurze Videos beim Training, bei Gürtelprüfungen, Wettkämpfen, Trainingslagern und Vereinsveranstaltungen. Bei der Anmeldung über SPOND werden Sie gefragt, ob Sie deren Verwendung zustimmen. Das umfasst Folgendes:',
      photos: [
        'Wir veröffentlichen sie auf dieser Website sowie auf den Facebook- und Instagram-Seiten des Vereins, um das Vereinsleben zu zeigen und die Erfolge unserer Mitglieder zu würdigen.',
        'Gelegentlich kann die Gemeinde Junglinster ein Vereinsfoto in ihren eigenen Publikationen verwenden.',
        'Für Mitglieder unter 18 Jahren erteilt ein Elternteil oder Erziehungsberechtigter die Einwilligung.',
      ],
    },
  },
};
