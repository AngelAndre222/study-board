// Sample boards for the browser tests. Made-up practice items, no real coursework.
const c3 = ['What <b>job</b> does it do?', 'AR verbs in the yo past end like <b>hablé</b>.', 'It is <b>tomé</b> or <b>tomí</b>.'];
const boards = {
  // typed answers, smaller steps, known mistakes, teach-back, tiles
  spanish: { key: 'spanish', title: 'ESPAÑOL · Sample', obj: 'Say what you did yesterday.', ph: 'escribe en español', me: 'Sample Student', goal: 'a goal', parts: [
    { id: '1', tk: 'preterite: yo -ar', q: 'Say it in Spanish:<br><b>I drank a coffee.</b>', fs: [
      { t: 'c', l: 'Step 1: Type the <b>whole sentence</b>', a: ['tomé un café', 'tome un cafe'], k: 'Tomé un café.', c: c3,
        b: [{ l: 'Type only <b>I drank</b>', a: ['tomé', 'tome'], h: 'Tomar is an AR verb.', y: 'AR verbs take é.' }, { l: 'Type <b>a coffee</b>', a: ['un café', 'un cafe'], h: 'Masculine.', y: 'Un goes with café.' }],
        wr: { 'tomo un cafe': 'Tomo is the present: I drink.' }, y: 'Tomar is an AR verb, so yo takes é.' }],
      a: 'Tomé un café.', d: ['Find the verb family first, then the ending.', 'I ate some tacos: Comí unos tacos.'] },
    { id: '2', tk: 'gustar', q: 'Say it in Spanish:<br><b>I am reading a book and I like it a lot.</b>', fs: [
      { t: 'c', l: 'Step 1: Type <b>I am reading a book</b>', a: ['estoy leyendo un libro'], k: 'Estoy leyendo un libro', c: c3, y: 'Estar plus the -ing form.' },
      { t: 'c', l: 'Step 2: Type <b>and I like it a lot</b>', a: ['y me gusta mucho'], k: 'y me gusta mucho', c: c3, al: { 'y me encanta': 'Also right.' }, y: 'The book does the pleasing.' }],
      a: 'Estoy leyendo un libro y me gusta mucho.', d: 'I am studying: Estoy estudiando.' },
    { id: '3', q: 'Explain it on paper: when do you use the <b>preterite</b>?', fs: [
      { t: 'w', tb: 1, l: 'Step 1: Write your <b>explanation</b>', m: 'Finished actions take the preterite.', c: c3, y: 'Teaching it back shows what you own.' }], a: 'Your rule, in your words.', d: ['m', 't'] },
    { id: '4', q: 'Pick one', fs: [
      { t: 'p', l: 'Step 1: Choose', o: ['fue', 'era', 'sido'], a: 'fue', h: 'Finished.', y: 'Done events.' },
      { t: 'q', l: 'Step 2: Order', o: ['me', 'gusta', 'mucho'], a: ['me', 'gusta', 'mucho'], j: ' ', h: 'Start with me.', y: 'ok' }], a: 'done', d: ['m', 't'] }] },
  // grammar colors, five smaller steps, chakra affirmations
  japanese: { key: 'japanese', title: 'Sample · い-adjectives', obj: 'Build the form, piece by piece.', aff: 'chakra', ph: 'type in romaji', parts: [
    { id: '1', tk: 'い-adj: past negative', q: '<span class="kana" style="font-size:1.9em;font-weight:600"><span class="s1">たのし</span><span class="s4">く</span><span class="s2">な</span><span class="s6">かった</span><span class="s3">いい</span></span><br><span class="romaji"><span class="s1">tanoshi</span><span class="s4">ku</span><span class="s2">na</span><span class="s6">katta</span> <span class="s3">ii</span></span><br>Now say: The movie <b>was not scary</b>.', fs: [
      { t: 'c', l: 'Step 1: Type the <b>whole form</b>', a: ['kowakunakattadesu'], k: 'こわくなかったです', c: ['What has to <b>come off</b> first?', 'Same build as たのしくなかったです.', 'It is kowakunakatta desu or kowaijanakatta desu.'],
        b: [{ l: 'Type the <b>stem</b>', a: ['kowa'], k: 'こわ', h: 'Drop い.', y: 'Stem.' }, { l: 'Type the <b>connector</b>', a: ['ku'], k: 'く', h: 'Always ku.', y: 'く connects.' }, { l: 'Type the <b>not</b> piece', a: ['na'], k: 'な', h: 'na', y: 'not' }, { l: 'Type the <b>past</b> ending', a: ['katta'], k: 'かった', h: 'katta', y: 'past' }, { l: 'Type the <b>polite ending</b>', a: ['desu'], k: 'です', h: 'desu', y: 'polite' }],
        y: 'Stem, く, な, かった, です.' }], a: 'こわくなかったです。', d: ['Drop い first.', 'さむくなかったです。'] },
    { id: '2', tk: 'particle: が', q: 'かんじ＿ わかりません。<br>kanji __ wakarimasen<br>I don’t understand kanji.', fs: [
      { t: 'c', l: 'Step 1: Type the particle', a: ['ga'], k: 'が', c: ['c1', 'c2', 'c3'], wr: { o: 'を marks an object.' }, y: 'が marks it.' }], a: 'かんじが わかりません。', d: ['m', 't'] }] },
  // number keypad, powers of ten, equation box, answer key wording
  chemistry: { key: 'chemistry', title: 'Sample · Moles', kl: 'Sample key', parts: [
    { id: '1a', pt: 4, tk: 'moles', q: 'How many moles are in 88.02 g CO₂?', k: 'Molar mass: 44.01 g/mol CO₂', fs: [
      { t: 'n', l: 'Step 1: Find moles (mol CO₂)', v: 'n =', u: ' mol CO₂', a: 2, tol: .002, sh: '2.000', c: ['Grams have to cancel.', 'Divide.', '2.000 or 0.5000.'], y: '88.02 ÷ 44.01.' },
      { t: 'n', l: 'Step 2: Find molecules', v: 'N =', a: 1.2e24, tol: .01, sci: 1, h: 'Use Avogadro.', y: '2 × 6.022×10²³' }], a: '2.000 mol.', d: ['Cancel units.', 'twin', '<table class="ch"><tr><th>Unit</th><th>Use</th></tr><tr><td>mol</td><td>count</td></tr></table>'] },
    { id: 'b', q: 'Next', fs: [{ t: 'n', l: 'Step 1: Find x', a: 7, h: 'Count the days in a week.', y: 'Seven days.' }], a: '7' }] },
  // an older board: no key, sub, obj or tb, HTML questions, single hints, the four-part Go deeper
  legacy: { title: 'Older sample', start: 'q2', done: ['q1'], photo: 'Send a photo of my work.', parts: [
    { id: 'q1', c: 'One', q: '<p class="lab">One</p><p>Type <b>blue</b>.</p>', fs: [{ t: 'c', l: 'Color', r: 'One word.', a: ['blue'], h: 'Like the sky.', y: 'It is blue.' }], a: 'blue', d: ['Look up.', [['First', 'why one'], ['Then', 'why two']], '<p>blue</p>', 'red'] },
    { id: 'q2', c: 'Two', q: '<p class="lab">Two</p><p style="color:var(--text-primary)">Pick <span class="s1">one</span> or <span class="s2">two</span>.</p>', fs: [{ t: 'p', l: 'Pick', o: ['one', 'two', 'three'], a: 'two', h: 'Not one.', y: 'Two.' }, { t: 'w', l: 'Write it', m: 'two', h: 'Three letters.', y: 'Spelling.' }], a: 'two', d: ['Read it.', [['First', 'why one']], '', 'three'] },
    { id: 'q3', c: 'Three', q: '<p>Case matters: the symbol for cobalt.</p>', fs: [{ t: 'c', l: 'Symbol', a: ['Co'], cs: 1, h: 'Two letters.', y: 'CO is a gas.' }], a: 'Co', d: ['Capital first.', [['First', 'why']], '', 'Cu'] }] },
};
const sheet = { t: 'Sample · い-adjective forms', obj: 'One pattern for four forms.', aff: 1, more: 1, b: [
  { q: '<b>さむい</b> samui, cold', l: 'Adjective' },
  { s: 'Drop the last い', y: 'the stem carries the meaning.', w: 'さむい → さむ', k: 'stem', c: 1 },
  { s: 'Add く, then ない', y: 'く joins the stem to not.', w: 'さむ + く + ない', k: 'connector', c: 4 },
  { row: [['さむ', 'samu', 'stem', 1], ['く', 'ku', 'connector', 4], ['な', 'na', 'not', 2], ['かった', 'katta', 'past', 6], ['いい', 'ii', 'exception', 3], ['?', 'desu', 'polite']], jn: [['samu', 1], ['ku', 4], ['na', 2], ['katta', 6], ['ii', 3], ['desu']] },
  { pt: '<span class="s1">さむ</span><span class="s4">く</span>', a: 'さむくなかったです。' }, { turn: 'Write <b>was not hot</b> on paper.' }] };
module.exports = { boards, sheet };
