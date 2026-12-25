// Behind the Shutter: the interviews shown on articles.html.
// One entry per project (numbered like the episodes). Every episode gets a spread in the catalog;
// an episode with no entry here shows as "Coming soon".
//
//   visual         the big photo on the left page (put the file in images/articles/).
//                  Leave it out to show the episode's own picture instead.
//   scan           optional: the hand-filled questionnaire, scanned (images/articles/).
//                  When given, it takes the place of the photo on the left page.
//   inset          optional small photo in the bottom-left corner (defaults to the visual).
//   featuring      the DJ, e.g. '@utami'
//   location       e.g. 'Sado Island, Niigata' (shown as SADO_ISLAND,_NIIGATA)
//   interviewee    the person's name;  role: e.g. 'rice farmer' → "INTERVIEW WITH THE RICE FARMER:"
//   qLabel/aLabel  initials before questions and answers (default L for login.jp, and the
//                  first letter of the interviewee's name)
//   transcript     the interview, in order: ['h', 'subtitle'], ['q', 'question'], ['a', 'answer']
//   transcript_ja  optional: the same in Japanese, shown in the narrow column on the right
//
// The entry below is SAMPLE text so you can see the layout: replace it with the real interview.

window.ARTICLES = {
  // A project with its own page: `page` points to a standalone HTML page with its own design.
  // It is shown in its strip and when opened, and also works on its own at that address.
  18: { page: 'projects/suyama/index.html', title: 'Suyama Stationery Shop' },
  33: { page: 'projects/sadogashima/index.html', title: 'Sadogashima' },

  37: {
    sample: true,
    visual: 'images/articles/ep36.jpg',
    scan: 'images/articles/ep36-card.jpg',
    featuring: '@dj_name',
    location: 'Town, Prefecture',
    interviewee: 'Interviewee name',
    role: 'owner',
    aLabel: 'S',
    transcript: [
      ['h', 'The shop'],
      ['q', 'How did the shop begin?'],
      ['a', 'The answer to this question will appear here once the interview transcript is added. Longer answers wrap onto several lines, like this one, so you can see how a full paragraph of conversation reads in the column.'],
      ['q', 'What does a normal day here look like?'],
      ['a', 'A second answer goes here. Each answer can be as long as it needs to be.'],
      ['q', 'What changed when the shop passed to a new generation?'],
      ['a', 'A third answer goes here. The interview scrolls inside the right page while the photo stays on the left.'],
      ['h', 'The set'],
      ['q', 'What was it like having a DJ set recorded inside the shop?'],
      ['a', 'A fourth answer goes here.'],
      ['q', 'Is there a sound you associate with this place?'],
      ['a', 'A fifth answer goes here. Use as many questions, answers and subtitles as the interview has.'],
      ['q', 'What would you like people to know before they visit?'],
      ['a', 'A last answer goes here, closing the conversation.'],
    ],
  },
};
