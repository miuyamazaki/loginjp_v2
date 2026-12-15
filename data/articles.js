// Behind the Shutter: the interviews shown on articles.html.
// One entry per episode number. An episode with no entry shows as "Coming soon".
//
//   visual       your designed image of the interviewee (put the file in images/articles/).
//                Leave it out to show the episode's own picture instead.
//   interviewee  the person's name;  role: e.g. "Owner, third generation"
//   intro        a short paragraph that opens the article
//   transcript   the interview, in order: ['q', 'question'] or ['a', 'answer'].
//                Questions are labelled LOGIN.JP and answers with the interviewee's name.
//
// The entry below is SAMPLE text so you can see the layout: replace it with the real interview.

window.ARTICLES = {
  36: {
    sample: true,
    visual: 'images/articles/ep36.jpg',
    interviewee: 'Interviewee name',
    role: 'Owner',
    intro: 'This is where a short introduction to the shop and the person behind it goes: a few sentences that set the scene before the conversation begins.',
    transcript: [
      ['q', 'How did the shop begin?'],
      ['a', 'The answer to this question will appear here once the interview transcript is added. Longer answers wrap onto several lines, like this one, so you can see how a full paragraph of conversation reads in the column.'],
      ['q', 'What does a normal day here look like?'],
      ['a', 'A second answer goes here. Each answer can be as long as it needs to be.'],
      ['q', 'What changed when the shop passed to a new generation?'],
      ['a', 'A third answer goes here. The transcript keeps scrolling on the right while the visual stays in place on the left.'],
      ['q', 'What was it like having a DJ set recorded inside the shop?'],
      ['a', 'A fourth answer goes here.'],
      ['q', 'Is there a sound you associate with this place?'],
      ['a', 'A fifth answer goes here. Use as many questions and answers as the interview has.'],
      ['q', 'What would you like people to know before they visit?'],
      ['a', 'A last answer goes here, closing the conversation.'],
    ],
  },
};
