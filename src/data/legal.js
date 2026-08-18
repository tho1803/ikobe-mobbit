/*
 * Rechtstexte für MOBBIT.
 *
 * Verantwortlicher im Sinne von Art. 4 Nr. 7 DSGVO ist das IKOBE Institut für
 * Kompetenz und Begabung (Thomas von Krafft). Die Angaben sind mit dem
 * Impressum auf www.ikobe.de abgeglichen.
 *
 * ACHTUNG beim Umzug auf ikobe.de: Der Abschnitt „Aufruf der Anwendung" in der
 * Datenschutzerklärung nennt den Hosting-Dienstleister. Wechselt die
 * Auslieferung von Netlify auf den eigenen Server, ist HOSTING anzupassen.
 */

export const verantwortlicher = {
  name: 'IKOBE – Institut für Kompetenz und Begabung',
  person: 'Thomas von Krafft',
  strasse: 'Hauptstraße 25',
  ort: '86498 Kettershausen',
  land: 'Deutschland',
  telefon: '0049-173 / 35 90 314',
  telefonHref: 'tel:+491733590314',
  email: 'tvk@ikobe.de',
  website: 'www.ikobe.de',
  ustId: 'DE266588839',
};

/*
 * Hosting-Dienstleister = Auftragsverarbeiter nach Art. 28 DSGVO.
 *
 * Stand jetzt liefert Netlify die Anwendung aus (siehe netlify.toml). Netlify
 * ist ein US-Unternehmen, damit liegt eine Übermittlung in ein Drittland vor
 * (Art. 44 ff. DSGVO), die abgesichert sein muss.
 *
 * Zieht MOBBIT auf den eigenen Server um, ist hier zu ersetzen durch:
 *   name: 'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen'
 *   drittland: null
 */
export const hosting = {
  name: 'Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA',
  drittland:
    'Dabei werden Daten in die USA übermittelt. Grundlage ist ein Vertrag zur ' +
    'Auftragsverarbeitung nach Art. 28 DSGVO zusammen mit den Garantien für ' +
    'Übermittlungen in Drittländer nach Art. 44 ff. DSGVO.',
};

export const aufsichtsbehoerde = {
  name: 'Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)',
  anschrift: 'Postfach 13 49, 91504 Ansbach',
  telefon: '+49 981 180093-0',
  website: 'www.lda.bayern.de',
};

export const stand = '18. August 2026';

export const impressum = {
  title: 'Impressum',
  sections: [
    {
      heading: 'Angaben gemäß § 5 DDG',
      blocks: [
        {
          address: [
            verantwortlicher.name,
            verantwortlicher.person,
            verantwortlicher.strasse,
            verantwortlicher.ort,
            verantwortlicher.land,
          ],
        },
      ],
    },
    {
      heading: 'Kontakt',
      blocks: [
        {
          contact: [
            { label: 'Telefon', value: verantwortlicher.telefon, href: verantwortlicher.telefonHref },
            { label: 'E-Mail', value: verantwortlicher.email, href: `mailto:${verantwortlicher.email}` },
            { label: 'Internet', value: verantwortlicher.website, href: `https://${verantwortlicher.website}` },
          ],
        },
      ],
    },
    {
      heading: 'Umsatzsteuer-Identifikationsnummer',
      blocks: [
        `Gemäß § 27a Umsatzsteuergesetz: ${verantwortlicher.ustId}`,
      ],
    },
    {
      heading: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
      blocks: [
        { address: [verantwortlicher.person, verantwortlicher.strasse, verantwortlicher.ort] },
      ],
    },
    {
      heading: 'Verbraucherstreitbeilegung',
      blocks: [
        'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
      ],
    },
    {
      heading: 'Haftung für Links',
      blocks: [
        'MOBBIT verweist an mehreren Stellen auf Beratungsangebote und Informationsseiten anderer Anbieter. Auf deren Inhalte haben wir keinen Einfluss. Zum Zeitpunkt der Aufnahme haben wir die verlinkten Seiten geprüft und keine Rechtsverstöße festgestellt. Eine dauerhafte inhaltliche Kontrolle ohne konkreten Anhaltspunkt ist nicht zumutbar. Werden uns Rechtsverstöße bekannt, entfernen wir den Link umgehend.',
      ],
    },
  ],
};

export const datenschutz = {
  title: 'Datenschutzerklärung',
  sections: [
    {
      heading: 'Das Wichtigste zuerst',
      lead: true,
      blocks: [
        'Ihre Antworten verlassen dieses Gerät nicht. MOBBIT rechnet die Auswertung im Browser aus. Es gibt keine Anmeldung, kein Benutzerkonto und keine Datenbank, in der Ihre Angaben landen. Wir erfahren weder, dass Sie den Fragebogen ausgefüllt haben, noch was Sie angekreuzt haben.',
        'Was wir wie jede Internetseite mitbekommen, ist der technische Aufruf der Anwendung. Was dabei anfällt, steht weiter unten.',
      ],
    },
    {
      heading: 'Verantwortlicher',
      blocks: [
        'Verantwortlich für die Datenverarbeitung im Sinne von Art. 4 Nr. 7 DSGVO ist:',
        {
          address: [
            verantwortlicher.name,
            verantwortlicher.person,
            verantwortlicher.strasse,
            verantwortlicher.ort,
          ],
        },
        {
          contact: [
            { label: 'Telefon', value: verantwortlicher.telefon, href: verantwortlicher.telefonHref },
            { label: 'E-Mail', value: verantwortlicher.email, href: `mailto:${verantwortlicher.email}` },
          ],
        },
      ],
    },
    {
      heading: 'Ihre Antworten im Fragebogen',
      blocks: [
        'Während Sie den Fragebogen ausfüllen, legt MOBBIT Ihren Zwischenstand im Sitzungsspeicher Ihres Browsers ab (sessionStorage). Das dient allein dazu, dass Ihre Antworten nicht verloren gehen, wenn Sie die Seite versehentlich neu laden.',
        'Diese Ablage ist für den Dienst, den Sie ausdrücklich aufgerufen haben, unbedingt erforderlich. Sie braucht deshalb nach § 25 Abs. 2 Nr. 2 TDDG keine Einwilligung. Aus demselben Grund zeigt MOBBIT kein Einwilligungsbanner.',
        'Der Sitzungsspeicher liegt auf Ihrem Gerät. Er wird gelöscht, sobald Sie den Browser-Tab schließen, sobald Sie die Auswertung erreichen oder sobald Sie den Test neu starten. Die Daten werden zu keinem Zeitpunkt an uns oder an Dritte übertragen.',
      ],
    },
    {
      heading: 'Aufruf der Anwendung',
      blocks: [
        'Beim Aufruf von MOBBIT verarbeitet der Server unseres Hosting-Dienstleisters die technisch notwendigen Verbindungsdaten: IP-Adresse, Datum und Uhrzeit, die angeforderte Datei, die übertragene Datenmenge, die zuvor besuchte Seite sowie Angaben zu Browser und Betriebssystem.',
        'Zweck ist die Auslieferung der Anwendung sowie der sichere und stabile Betrieb. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt darin, die Anwendung überhaupt bereitstellen und vor Angriffen schützen zu können.',
        'Die Protokolldaten werden gelöscht, sobald sie für diese Zwecke nicht mehr erforderlich sind. Eine Zusammenführung mit anderen Daten findet nicht statt, und wir werten sie nicht personenbezogen aus.',
        `Die Anwendung wird ausgeliefert durch ${hosting.name}. Der Dienstleister ist als Auftragsverarbeiter nach Art. 28 DSGVO für uns tätig und an unsere Weisungen gebunden.`,
        hosting.drittland,
      ],
    },
    {
      heading: 'Schriftarten',
      blocks: [
        'MOBBIT verwendet die Schriftart Open Sans. Die Schriftdateien liegen auf unserem eigenen Server und werden von dort geladen. Eine Verbindung zu Google-Servern wird nicht aufgebaut, und es wird keine IP-Adresse an Google übertragen.',
      ],
    },
    {
      heading: 'Die PDF-Auswertung',
      blocks: [
        'Die Auswertung, die Sie am Ende als PDF herunterladen können, wird vollständig in Ihrem Browser erzeugt. Es wird nichts hochgeladen und nichts auf einem Server zwischengespeichert. Die fertige Datei liegt danach ausschließlich auf Ihrem Gerät.',
      ],
    },
    {
      heading: 'Terminvereinbarung',
      blocks: [
        'Über die Schaltfläche für einen Online-Termin gelangen Sie zu einem Buchungskalender des Anbieters Motion (usemotion.com). Der Aufruf erfolgt erst, wenn Sie die Schaltfläche anklicken, und öffnet sich in einem neuen Fenster. Ab diesem Moment gilt die Datenschutzerklärung dieses Anbieters. Übertragen werden dann die für einen Seitenaufruf üblichen Verbindungsdaten sowie die Angaben, die Sie dort selbst eintragen.',
      ],
    },
    {
      heading: 'Verweise auf Beratungsangebote',
      blocks: [
        'Am Ende der Auswertung finden Sie Telefonnummern und Links zu Beratungsstellen und Informationsseiten. Diese Angebote werden von anderen Stellen betrieben. Klicken Sie einen Link an, verlassen Sie MOBBIT; für die Verarbeitung Ihrer Daten ist dann der jeweilige Anbieter verantwortlich. Wir erfahren nicht, ob und welchen Link Sie angeklickt haben.',
      ],
    },
    {
      heading: 'Angaben über Kinder und Jugendliche',
      blocks: [
        'MOBBIT richtet sich an Erwachsene: an Eltern, an pädagogische Fachkräfte und an Lehrerinnen und Lehrer. Der Fragebogen wird also nicht vom Kind ausgefüllt, sondern über ein Kind. Damit ist MOBBIT kein Dienst, der einem Kind unmittelbar angeboten wird; Art. 8 DSGVO ist nicht einschlägig.',
        'Die Angaben, die Sie machen, beschreiben gleichwohl ein Kind oder eine jugendliche Person und sind entsprechend schutzbedürftig. Genau deshalb ist MOBBIT so gebaut, dass diese Angaben Ihr Gerät nicht verlassen: Wir verarbeiten sie nicht, wir sehen sie nicht, und wir können sie nicht herausgeben.',
        'Ein Hinweis in eigener Sache, der über das Rechtliche hinausgeht: Die PDF-Auswertung enthält alles, was Sie eingetragen haben. Bewahren Sie die Datei so auf, dass sie nicht in falsche Hände gerät, und geben Sie sie nur weiter, wenn es der Sache dient. Kinder und Jugendliche haben ein Recht darauf, altersgerecht zu erfahren, was über sie festgehalten wird.',
      ],
    },
    {
      heading: 'Keine automatisierte Entscheidung im Einzelfall',
      blocks: [
        'Die Punktzahl und die Einordnung, die MOBBIT anzeigt, sind eine fachliche Orientierungshilfe für Sie. Es wird keine Entscheidung getroffen, die Ihnen oder dem Kind gegenüber rechtliche Wirkung entfaltet oder Sie in ähnlicher Weise erheblich beeinträchtigt. Eine automatisierte Entscheidungsfindung einschließlich Profiling nach Art. 22 DSGVO findet nicht statt.',
      ],
    },
    {
      heading: 'Ihre Rechte',
      blocks: [
        'Ihnen stehen gegenüber dem Verantwortlichen die folgenden Rechte zu:',
        {
          list: [
            'Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO)',
            'Berichtigung unrichtiger Daten (Art. 16 DSGVO)',
            'Löschung (Art. 17 DSGVO)',
            'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
            'Datenübertragbarkeit (Art. 20 DSGVO)',
            'Widerspruch gegen eine Verarbeitung, die auf Art. 6 Abs. 1 lit. f DSGVO beruht (Art. 21 DSGVO)',
          ],
        },
        'Wenden Sie sich dafür an die oben genannte Adresse. Bitte beachten Sie: Weil wir Ihre Antworten nicht erhalten und nicht speichern, können wir zu diesen Angaben auch keine Auskunft erteilen. Wir wüssten nicht, wonach wir suchen sollten.',
      ],
    },
    {
      heading: 'Beschwerderecht',
      blocks: [
        'Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen die DSGVO verstößt, können Sie sich nach Art. 77 DSGVO bei einer Aufsichtsbehörde beschweren. Für uns zuständig ist:',
        {
          address: [
            aufsichtsbehoerde.name,
            aufsichtsbehoerde.anschrift,
            `Telefon: ${aufsichtsbehoerde.telefon}`,
            aufsichtsbehoerde.website,
          ],
        },
      ],
    },
    {
      heading: 'Änderungen',
      blocks: [
        `Wir passen diese Erklärung an, wenn sich die Anwendung ändert oder die Rechtslage es verlangt. Stand: ${stand}.`,
      ],
    },
  ],
};
