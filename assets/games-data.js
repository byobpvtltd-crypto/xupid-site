// Shared by the pages (build.mjs) and the games in the browser (games.js).
// Know-me questions: [what you answer, what your friend sees, options]. Only ever add to the END: links store positions.
export const KNOW = [
  ['It’s 2am and you’re hungry. You make…', 'It’s 2am and {n} is hungry. They make…', ['Maggi', 'A food order', 'Whatever’s in the fridge', 'Nothing, back to sleep']],
  ['Your phone battery is usually…', '{n}’s phone battery is usually…', ['Fully charged', 'Around half', 'On 4%', 'Already dead']],
  ['You say “five minutes away”. You’re…', '{n} says “five minutes away”. They’re…', ['Actually five minutes away', 'In an auto', 'In the shower', 'Still in bed']],
  ['Your hidden talent is…', '{n}’s hidden talent is…', ['Cooking', 'Dancing', 'Remembering everything', 'Sleeping anywhere']],
  ['The quickest way to annoy you?', 'The quickest way to annoy {n}?', ['Chew loudly', 'Cancel last minute', 'Reply “k”', 'Touch their food']],
  ['Your perfect Sunday is…', '{n}’s perfect Sunday is…', ['A trek', 'Bed till noon', 'A long lunch out', 'Movies at home']],
  ['When you like someone, you…', 'When {n} likes someone, they…', ['Tell them', 'Tell everyone else', 'Act weird', 'Deny it forever']],
  ['Pick your drink.', '{n}’s drink is…', ['Chai', 'Coffee', 'Cold coffee', 'Just water']],
  ['You won ₹10,000. First thing?', '{n} won ₹10,000. First thing?', ['Food', 'Shopping', 'A trip', 'Save it']],
  ['In the group chat, you’re the one who…', 'In the group chat, {n} is the one who…', ['Replies first', 'Only sends memes', 'Reads and vanishes', 'Sends voice notes']],
  ['Your go-to song mood is…', '{n}’s go-to song mood is…', ['Heartbreak', 'Party', 'Old Hindi', 'Lo-fi']],
  ['You’re most scared of…', '{n} is most scared of…', ['Lizards', 'Heights', 'Horror movies', 'Phone calls']],
];
export const KNOW_SAY = [[8, 'Are you two the same person?'], [6, 'You really do listen.'], [4, 'Not bad. Not best-friend good.'], [2, 'You need to hang out more.'], [0, 'Have you two met?']];

export const FLAMES = {
  F: ['Friends', 'Solid. Or the slowest love story ever.'], L: ['Lovers', 'Act normal. Act normal.'], A: ['Affection', 'Something’s there. Go find out what.'],
  M: ['Marriage', 'Slow down. Ask them for coffee first.'], E: ['Enemies', 'So, enemies to lovers, then?'], S: ['Siblings', 'Ouch. We don’t talk about this one.'],
};

// Each answer scores 0 to 3.
export const CRUSH = [
  ['Who texts first?', [['Mostly them', 3], ['It’s about even', 2], ['Mostly me', 1], ['We don’t text', 0]]],
  ['How do they reply?', [['Quickly, with questions', 3], ['Slowly, but properly', 2], ['One word', 0], ['Only on stories', 1]]],
  ['Do they remember small things you said?', [['All the time', 3], ['Sometimes', 2], ['Not that I’ve noticed', 0]]],
  ['You’re both in a group. They…', [['End up next to me', 3], ['Talk to me a bit', 2], ['Treat me like everyone else', 1], ['Barely notice', 0]]],
  ['Do they make plans with just you?', [['Yes, and they turn up', 3], ['They say “we should”', 1], ['Only in a group', 1], ['No', 0]]],
  ['When you’re having a bad day, they…', [['Check on me', 3], ['Help if I ask', 2], ['Change the subject', 0], ['Wouldn’t know', 0]]],
  ['Do their friends act funny around you?', [['Yes, very', 3], ['Maybe a bit', 2], ['No', 0], ['Haven’t met them', 1]]],
];
export const CRUSH_SAY = [
  [15, 'Looks like yes', 'They’re putting in effort, and effort is the best sign there is. Ask them out. Keep it small: chai, one hour, this week.'],
  [9, 'Could be', 'There’s something, but it might be friendliness. Suggest a plan with just the two of you and see if they make it happen.'],
  [4, 'Hard to say', 'You’re doing most of the work. Stop texting first for a few days and see what they do.'],
  [0, 'Probably not', 'That stings, but now you’re free to like someone who likes you back.'],
];

export const BIOS = [
  ['funny', 'Will share my fries. Terms and conditions apply.'], ['funny', 'Looking for someone to send me reels at 1am and pretend it’s a personality.'], ['funny', '5’11 in shoes. Honest about the shoes.'], ['funny', 'My mother thinks I’m on LinkedIn.'], ['funny', 'Professional over-orderer. Need a partner for the leftovers.'],
  ['sweet', 'I’ll remember how you take your chai.'], ['sweet', 'Looking for my favourite notification.'], ['sweet', 'Good listener. Better if there’s cake.'], ['sweet', 'Here for long walks and longer conversations.'], ['sweet', 'Soft heart, strong opinions on biryani.'],
  ['short', 'Chai first, questions later.'], ['short', 'Mostly free on Sundays.'], ['short', 'Ask me about my last trek.'], ['short', 'Bad at bios. Good at dinner.'], ['short', 'Two truths and a lie? You go first.'],
  ['real', 'Looking for something serious, with someone who doesn’t take themselves too seriously.'], ['real', 'I work hard, call my parents, and want someone to do nothing with.'], ['real', 'Done with small talk. Tell me what you’re excited about.'], ['real', 'New in the city. Show me your favourite place to eat.'], ['real', 'I reply. That’s it, that’s the bio.'],
];

export const VALENTINE = [
  ['2027-02-07', 'Rose Day', 'One flower from the corner stall beats a bouquet they have to carry all day.'],
  ['2027-02-08', 'Propose Day', 'It can be “will you get dinner with me?” Small counts.'],
  ['2027-02-09', 'Chocolate Day', 'Buy the one they had as a kid, not the fancy box.'],
  ['2027-02-10', 'Teddy Day', 'Not a teddy person? A photo of the nearest street dog works.'],
  ['2027-02-11', 'Promise Day', 'Promise something you’ll do this week. Then do it.'],
  ['2027-02-12', 'Hug Day', 'Ask first. Long distance? Send a voice note.'],
  ['2027-02-13', 'Kiss Day', 'Only if you both want to. Forehead kisses count.'],
  ['2027-02-14', 'Valentine’s Day', 'Go for breakfast. It’s cheaper, quieter and nobody else thinks of it.'],
];

// Couple quiz: both people answer about the two of them, on one phone.
export const COUPLE = ['Who falls asleep first during a movie?', 'Who says sorry first?', 'Who takes longer to get ready?', 'Who’s more likely to get you both lost?', 'Who spends more on food?', 'Who made the first move?', 'Who’s the bigger drama queen?', 'Who’d survive longer without their phone?'];
export const COUPLE_SAY = [[8, 'Same brain, two bodies.'], [6, 'You’ve been paying attention.'], [4, 'You agree on the important stuff. Probably.'], [0, 'Are you two in the same relationship?']];
export const ASK = [
  ['Easy', ['What’s the best thing that happened to you this week?', 'What did you think of me the first time we met?', 'Which of my friends do you like the most?', 'What song makes you think of me?', 'What do I do that always makes you laugh?']],
  ['Flirty', ['When did you know you liked me?', 'What should I wear on our next date?', 'What’s one thing you’ve been too shy to tell me?', 'Where would you like our next kiss to be?', 'Which photo of me do you look at the most?']],
  ['Deep', ['What makes you feel loved, on an ordinary day?', 'What’s something you’re scared to ask me for?', 'What did your parents teach you about love, good or bad?', 'What do you need when you’re upset: space or a hug?', 'What would you like us to do differently?']],
  ['The future', ['Which city would you live in with me?', 'How do you want us to handle money?', 'Do you want kids? No wrong answer.', 'How involved should our families be?', 'What does a good Tuesday look like when we’re 60?']],
  ['Long distance', ['What’s the hardest hour of the day without me?', 'Do you prefer a long call or lots of small ones?', 'What’s the first thing we’ll eat when we meet?', 'What do you miss that I wouldn’t guess?', 'When are we meeting next? Pick a date.']],
];

// [truths, dares] for each group. Keep them clean, legal and safe to do indoors.
export const DARES = {
  friends: [['What’s the last lie you told someone in this room?', 'Who here would you call at 3am?', 'What’s the worst date you’ve been on?', 'What’s the most embarrassing thing in your search history this week?', 'Who was your first crush, and do they know?', 'What’s a compliment you’ve never forgotten?', 'What do you pretend to like?', 'Which friend’s ex did you never like?', 'What’s the longest you’ve gone without a bath?', 'What’s a habit you hide from your family?', 'When did you last cry, and why?', 'What would you do if nobody could judge you?'],
    ['Do your best Bollywood entrance.', 'Speak only in song lyrics until your next turn.', 'Let the group choose your profile photo for an hour.', 'Imitate someone in the room until they’re guessed.', 'Call a family member and tell them you love them.', 'Sell the nearest object to the group in 30 seconds.', 'Show the last photo in your gallery.', 'Dance for 20 seconds with no music.', 'Say something nice to each person here.', 'Do your worst accent for two turns.', 'Tell a joke. Keep going until someone laughs.', 'Make chai or fetch snacks for everyone.']],
  couple: [['What did you tell your friends about me after we met?', 'When did you first want to kiss me?', 'What’s something I do that you secretly love?', 'What were you most nervous about on our first date?', 'Which of my habits took some getting used to?', 'What’s a memory of us you replay?', 'What do you wish I asked you more often?', 'What’s one thing we should do again?', 'When did you last feel proud of me?', 'What would you change about our weekends?', 'What’s the sweetest thing I’ve done for you?', 'What are you looking forward to with us?'],
    ['Send me the first photo you ever saved of me.', 'Slow dance with me for one full song.', 'Give me a two-minute shoulder rub.', 'Describe me in three words, no thinking.', 'Recreate our first photo together.', 'Plan our next date in 60 seconds, out loud.', 'Write me a two-line poem right now.', 'Let me pick your outfit tomorrow.', 'Look into my eyes for a minute without laughing.', 'Do your best impression of me.', 'Leave me a voice note to open tomorrow.', 'Feed me the next thing we eat.']],
};

// Dating wrapped: [key, question, answers, label on the card]
export const WRAP = [
  ['w26-dates', 'How many first dates in 2026?', ['None', '1 or 2', '3 to 5', 'More than 5'], 'First dates'],
  ['w26-crush', 'How many crushes?', ['Zero, very peaceful', 'One, very serious', 'Two or three', 'Lost count'], 'Crushes'],
  ['w26-talk', 'Longest talking stage?', ['Never had one', 'A few weeks', 'A few months', 'Still in it'], 'Longest talking stage'],
  ['w26-ghost', 'Any ghosting?', ['Got ghosted', 'Did the ghosting', 'Both, sorry', 'None at all'], 'Ghosting'],
  ['w26-food', 'What got you through it?', ['Chai', 'Momos', 'Biryani', 'Maggi at 2am'], 'Powered by'],
  ['w26-next', 'What’s the plan for 2027?', ['Texting first', 'No more “hey”', 'Fewer dates, better ones', 'Meeting my person'], 'In 2027'],
];
// The first rule that fits names your year.
export const WRAP_SAY = [
  [p => p[2] === 3, 'Still just talking', 'Someone has to say it first. It might be you.'],
  [p => p[0] === 3, 'Booked and busy', 'The café staff know your order. And your type.'],
  [p => p[3] === 0, 'Left on seen', 'Their loss. You had good stories.'],
  [p => p[3] === 1, 'The vanishing act', 'New year, new habit: say bye properly.'],
  [p => p[1] === 3, 'Hopeless romantic', 'So many crushes, so little time.'],
  [p => p[1] === 1, 'One-crush loyalist', 'You don’t do backup plans.'],
  [p => p[0] === 0, 'Main character, solo', 'Zero dates. Great sleep.'],
  [() => true, 'Taking it slow', 'No rush. Good things take chai.'],
];
// The three cards. Only the dating one is counted, so the other two have no count key.
export const WRAPS = {
  dating: { card: 'My 2026 dating wrapped', file: 'my-dating-wrapped-2026', text: 'My 2026 in dating', q: WRAP, say: WRAP_SAY },
  relationship: { card: 'Our 2026 wrapped', file: 'our-relationship-wrapped-2026', text: 'Our 2026 together', q: [
    [0, 'How long have you been together?', ['Brand new', 'Under a year', 'A few years', 'Feels like forever'], 'Together'],
    [0, 'How many trips this year?', ['None yet', 'One', 'Two or three', 'Always packing'], 'Trips'],
    [0, 'Who says sorry first?', ['Me', 'Them', 'Both at once', 'We never fight (lies)'], 'Says sorry first'],
    [0, 'Your most-sent message?', ['“Reached?”', '“Khana khaya?”', 'Reels, only reels', '“Good morning”'], 'Most sent'],
    [0, 'Your go-to date?', ['Street food', 'Long drives', 'Movies', 'Staying in'], 'Go-to date'],
    [0, 'What’s the plan for 2027?', ['A proper trip', 'Meeting the parents', 'More date nights', 'Same again, please'], 'In 2027'],
  ], say: [
    [p => p[5] === 1, 'Getting serious', 'Practise your namaste. And your chai.'],
    [p => p[1] === 3, 'Travel partners', 'One packs. The other forgets the charger.'],
    [p => p[3] === 2, 'Reels relationship', 'Love is forty reels a day.'],
    [p => p[0] === 0, 'New and obsessed', 'Your friends have heard everything. Twice.'],
    [p => p[4] === 0, 'Partners in pani puri', 'One plate. Two spoons. No sharing the last one.'],
    [p => p[4] === 3, 'Professional homebodies', 'Plans cancelled. Best night ever.'],
    [p => p[0] === 3, 'Old married energy', 'You finish each other’s fries.'],
    [() => true, 'Quietly solid', 'No drama. Just the two of you.'],
  ] },
  crush: { card: 'My 2026 crush wrapped', file: 'my-crush-wrapped-2026', text: 'My 2026 crush', q: [
    [0, 'Who was it?', ['A friend', 'Work or college', 'A stranger I kept seeing', 'Someone online'], 'The crush'],
    [0, 'How did you act around them?', ['Totally normal', 'Forgot how to talk', 'Avoided them', 'Laughed at everything'], 'How I acted'],
    [0, 'How often did you check their profile?', ['Never', 'Once a week', 'Daily', 'No comment'], 'Profile checks'],
    [0, 'Did they know?', ['No idea', 'Maybe', 'Yes, I told them', 'Everyone knew'], 'Did they know?'],
    [0, 'Best moment?', ['They laughed at my joke', 'They texted first', 'We talked for hours', 'Eye contact, once'], 'Best moment'],
    [0, 'What’s the plan for 2027?', ['Telling them', 'Moving on', 'Waiting for a sign', 'New year, new crush'], 'In 2027'],
  ], say: [
    [p => p[3] === 2, 'The brave one', 'You said it out loud. Most people never do.'],
    [p => p[5] === 0, 'Almost there', 'Practise in the mirror first.'],
    [p => p[5] === 1, 'Closing the tab', 'Good crush. Better lesson.'],
    [p => p[2] === 3, 'No further questions', 'We won’t ask about the 2am scrolling.'],
    [p => p[3] === 3, 'Worst kept secret', 'Even the chaiwala knew.'],
    [p => p[1] === 1, 'Lost for words', 'They said hi. You said “you too”.'],
    [p => p[4] === 3, 'Living on eye contact', 'One look. Twelve months.'],
    [() => true, 'Silent admirer', 'Nobody knew. Except your playlist.'],
  ] },
};
