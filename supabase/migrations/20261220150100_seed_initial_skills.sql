-- First skills for the daily rotation. Content lives in a migration so that
-- production gets it via `supabase db push`, not only local `db reset`.

insert into public.skills (position, title, summary, duration_minutes, steps) values
(1, 'Box Breathing', 'Eine Atemtechnik, mit der du dich in zwei Minuten beruhigst, z. B. vor einem Gespräch.', 3, array[
  'Setz dich aufrecht hin und atme einmal komplett aus.',
  '4 Sekunden durch die Nase einatmen.',
  '4 Sekunden die Luft anhalten.',
  '4 Sekunden durch den Mund ausatmen.',
  '4 Sekunden halten. Wiederhole das Ganze 5 Runden.'
]),
(2, 'Der Palstek', 'Der wichtigste Knoten überhaupt: eine feste Schlaufe, die sich nicht zuzieht und leicht wieder aufgeht.', 10, array[
  'Nimm ein Seil, einen Gürtel oder ein Ladekabel.',
  'Leg eine kleine Öse ins lange Ende (das ist der „Teich“).',
  'Führ das kurze Ende von unten durch die Öse („der Hase kommt aus dem Teich“).',
  'Führ es hinter dem langen Ende herum („um den Baum“) und zurück durch die Öse.',
  'Festziehen. Binde ihn fünfmal, beim letzten Mal mit geschlossenen Augen.'
]),
(3, 'Die 60-Sekunden-Vorstellung', 'Stell dich in einer Minute so vor, dass man sich an dich erinnert.', 10, array[
  'Schreib drei Sätze: wer du bist, was du gerade machst, was dich daran begeistert.',
  'Streich alles, was austauschbar klingt.',
  'Sprich es laut und stopp die Zeit. Ziel: unter 60 Sekunden.',
  'Nimm dich mit dem Handy auf und hör es dir einmal an.',
  'Noch zweimal üben und dabei frei sprechen.'
]),
(4, 'Offene Fragen stellen', 'Bessere Gespräche durch Fragen, auf die man nicht mit Ja oder Nein antworten kann.', 5, array[
  'Schreib drei Ja/Nein-Fragen auf, die du oft stellst (z. B. „War dein Tag gut?“).',
  'Formuliere jede als offene Frage mit Was, Wie oder Wofür um.',
  'Stell heute mindestens einer Person eine davon.',
  'Hör zu und stell eine Anschlussfrage, bevor du von dir erzählst.'
]),
(5, 'Ein Pomodoro-Fokusblock', 'Arbeite 25 Minuten ohne Ablenkung an genau einer Sache.', 30, array[
  'Such dir eine Aufgabe aus, die du aufschiebst.',
  'Handy in einen anderen Raum, Benachrichtigungen aus.',
  'Timer auf 25 Minuten stellen und nur an dieser Aufgabe arbeiten.',
  'Ablenkende Gedanken kurz auf einen Zettel schreiben und weitermachen.',
  'Danach 5 Minuten Pause, weg vom Bildschirm.'
]),
(6, 'Zehn Tastenkürzel', 'Spar jeden Tag Minuten am Computer mit den wichtigsten Shortcuts.', 10, array[
  'Lern: Kopieren, Einfügen, Ausschneiden, Rückgängig, Wiederholen.',
  'Lern: Alles markieren, Suchen, neuen Tab öffnen, Tab schließen, geschlossenen Tab wiederherstellen.',
  'Schreib sie auf einen Zettel neben die Tastatur.',
  'Nutz für die nächste Viertelstunde nur noch die Tastatur dafür, nicht die Maus.'
]),
(7, 'Ein Gericht ohne Rezept', 'Koch etwas aus dem, was da ist, statt nach Anleitung.', 30, array[
  'Schau in den Kühlschrank und nimm drei Zutaten, die zusammenpassen könnten.',
  'Entscheide: Pfanne, Topf oder Ofen.',
  'Würze in kleinen Schritten und probiere nach jedem Schritt.',
  'Notier dir in einem Satz, was du beim nächsten Mal anders machst.'
]);
