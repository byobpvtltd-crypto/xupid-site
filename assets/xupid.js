const { VIBES, QUIZ, DAILY, DATES, ICE, TRAITS, slug, matchScore } = (() => {
// Quiz results, questions, date ideas and icebreakers. Traits are 0-10.
const VIBES = {
  chai: { name: 'Cutting Chai', color: '#FFD8C6', line: 'Small glass, big conversations.', about: 'You’re easy company. People tell you things they didn’t plan to, and you remember all of it. You’d rather have one good hour on a footpath than a fancy evening with bad banter.', t: { plan: 5, energy: 4, romance: 6, talk: 9 }, date: 'A tapri crawl: three stalls, one winner.' },
  rain: { name: 'First Rain', color: '#D5E4F7', line: 'Hopeless romantic, zero apologies.', about: 'You notice the light, the song, the way someone says your name. You fall for moments first and people second. You also have a playlist ready for this exact feeling.', t: { plan: 3, energy: 4, romance: 10, talk: 6 }, date: 'A long walk somewhere green, ideally with one umbrella.' },
  scooty: { name: 'Midnight Scooty', color: '#FFC2CB', line: 'Plans are a suggestion.', about: 'You’re the “I’m outside, come down” person. Boredom is your only enemy. Life with you is unplanned, slightly underslept and never dull.', t: { plan: 1, energy: 10, romance: 6, talk: 6 }, date: 'Pick a direction, ride till you find dessert.' },
  coffee: { name: 'Filter Coffee', color: '#D3F0E1', line: 'Slow brew. Worth the wait.', about: 'You don’t rush, and you don’t play games. You reply when you mean it, show up on time and ask the second question. Calm is your superpower.', t: { plan: 9, energy: 2, romance: 6, talk: 5 }, date: 'A bookshop, then coffee, then swapping the books.' },
  teekha: { name: 'Extra Teekha', color: '#FFB9A3', line: 'Handles spice. Is spice.', about: 'You flirt by arguing. You say the thing everyone else is typing and deleting. Anyone who can keep up gets the most loyal person in the room.', t: { plan: 4, energy: 9, romance: 4, talk: 9 }, date: 'A pani puri face-off. Loser plans date two.' },
  aux: { name: 'Aux Cord', color: '#EBCFE6', line: 'Speaks fluent playlist.', about: 'You send songs instead of paragraphs, and somehow it says more. Your taste is your personality, and you’re quietly thrilled when someone gets the reference.', t: { plan: 5, energy: 6, romance: 8, talk: 2 }, date: 'A small gig, or one pair of earphones and a long bus ride.' },
};
const QUIZ = [
  ['It’s Friday, 9pm. You are', [['On a call that started as “quick question”', 'chai'], ['Already out. Who’s asking?', 'scooty'], ['Home, happy, not sorry', 'coffee'], ['Making the playlist for someone else’s party', 'aux']]],
  ['Your crush texts “hey”. You reply', [['“Heyyy” after typing six versions', 'rain'], ['A song link. No context.', 'aux'], ['“That’s it? Try again.”', 'teekha'], ['“Hey! How did the interview go?”', 'coffee']]],
  ['Pick the date that sounds most like you', [['Tapri, two chais, three hours', 'chai'], ['Sunset point with a blanket', 'rain'], ['Spicy food challenge', 'teekha'], ['“Get in, we’re going somewhere”', 'scooty']]],
  ['What makes you catch feelings?', [['They remember tiny details', 'rain'], ['They can match my sarcasm', 'teekha'], ['They do what they said they’d do', 'coffee'], ['Silence with them isn’t awkward', 'aux']]],
  ['Your friends would call you', [['The therapist', 'chai'], ['The bad influence', 'scooty'], ['The one with the plan', 'coffee'], ['The one who says it to your face', 'teekha']]],
  ['The biggest ick', [['Rude to the waiter', 'chai'], ['“I don’t really listen to music”', 'aux'], ['Never makes an effort', 'rain'], ['Needs two weeks’ notice for anything', 'scooty']]],
  ['Last one. Love should feel like', [['Coming home', 'coffee'], ['The first drop of rain', 'rain'], ['A best friend you can’t stop looking at', 'chai'], ['A song you play on repeat', 'aux'], ['A dare', 'teekha'], ['A road trip with no return ticket', 'scooty']]],
];
const DAILY = [
  ['They like your photo from 2019. You', 'Like one of theirs back', 'Screenshot, send to group chat'], ['First date bill', 'Split it', 'Whoever asked, pays'], ['Good morning texts', 'Every day please', 'Only if you mean it'],
  ['Would you date someone who doesn’t like chai?', 'Sure, more for me', 'I need time to process this'], ['Meeting their friends', 'Within a month', 'When it’s serious'], ['Voice notes', 'Send me a podcast', 'Please just type'],
  ['Better first date', 'Food', 'An activity'], ['Double texting', 'Totally fine', 'I’ll wait it out'], ['Your ex likes your story', 'Meaningless', 'It’s a message'],
  ['Movie on the first date', 'Yes, no awkward talking', 'No, that’s two hours of silence'], ['Matching outfits', 'Adorable', 'Absolutely not'], ['They’re 30 minutes late', 'It’s traffic, relax', 'That’s a no from me'],
  ['Who says “I love you” first?', 'Me, probably', 'Them, definitely'], ['Sharing dessert', 'Two spoons', 'Order your own'], ['Long distance', 'For the right one', 'I know my limits'],
  ['Soft launch or hard launch?', 'Hand in the corner of a photo', 'Full post, full caption'], ['Pet names', 'Jaan, baby, all of it', 'My name works fine'], ['Phone passwords', 'Share them', 'Keep them private'],
  ['Better text back', 'Fast and short', 'Slow and thoughtful'], ['A surprise visit', 'Best thing ever', 'Call me first'], ['Dancing at a wedding', 'First on the floor', 'Guarding the snacks'],
  ['Better quality', 'Makes me laugh', 'Makes me feel calm'], ['They don’t use Instagram', 'Green flag', 'Suspicious'], ['Beach or mountains, together', 'Beach', 'Mountains'],
  ['Cook together or order in?', 'Cook', 'Order'], ['Reply after a great date', 'The same night', 'Next morning'], ['Late-night drive or early-morning walk?', 'Drive', 'Walk'], ['Meet their dog or their parents first?', 'Dog, obviously', 'Parents, I’m brave'],
];
// text, budget (0 free, 1 under 500, 2 under 1500), mood
const DATES = [
  ['Swap tiffins in a park. Whoever finishes first liked it more.', 0, 'food'], ['Cook dinner together from whatever’s already in the kitchen. For when you know each other well.', 0, 'food'],
  ['Climb a tekdi at sunrise. Loser of the race picks the breakfast spot.', 0, 'wild'], ['Flip a coin at every corner, somewhere busy, and see where you end up.', 0, 'wild'],
  ['Watch the sunrise, then argue about where the best poha is.', 1, 'food'], ['Three tapris, one scorecard. Rate the chai, then defend your scores.', 1, 'food'], ['Pani puri face-off. Loser plans the next date.', 1, 'food'], ['Pick a cuisine neither of you has tried. Order the thing you can’t pronounce.', 2, 'food'], ['Cook one dish from each other’s home state.', 2, 'food'], ['Buy fruit you’ve never tasted at a local market and rank it.', 1, 'food'],
  ['Walk the oldest street in your city and make up stories about the houses.', 0, 'slow'], ['Go to a bookshop. Each pick a book for the other, no explaining till later.', 2, 'slow'], ['Museum date: find the painting that looks most like your friend.', 1, 'slow'], ['Sit by water. Phones stay away until someone sees a bird.', 0, 'slow'], ['One pair of earphones, five songs each, no skipping.', 0, 'slow'], ['Sketch each other in ten minutes. Keep the results forever.', 0, 'slow'],
  ['Take a bus to the last stop and explore whatever’s there.', 1, 'wild'], ['Go bowling with a dare for every gutter ball.', 2, 'wild'], ['Beginner trek with a nashta stop at the bottom.', 1, 'wild'], ['Rent cycles and get lost on purpose, somewhere busy and well lit.', 1, 'wild'], ['Open mic night. One of you has to go up.', 1, 'wild'], ['Arcade battle: best of seven.', 2, 'wild'],
  ['Window seat, rain outside, bhutta or pakoras in hand.', 1, 'rain'], ['Umbrella walk with a playlist made only of rain songs.', 0, 'rain'], ['Board games at a café till it stops pouring.', 2, 'rain'], ['Photo walk: puddles, reflections and one good photo of each other.', 0, 'rain'], ['Pottery class. Whatever you make, you swap.', 2, 'rain'], ['Catch an afternoon show, then review it like serious critics.', 2, 'rain'],
];
const ICE = [
  ['newyear', 'Happy New Year! You’re the only notification I didn’t mute at midnight.'], ['newyear', 'Happy New Year. My resolution is to text you first more often. Starting now.'], ['newyear', 'New year, same crush. Happy New Year, you.'], ['newyear', 'Happy New Year! What’s one thing you want more of in 2027?'], ['newyear', 'Happy New Year! You, me, chai, first week of January. Pick a day.'], ['newyear', 'Happy New Year! Naya saal, purani chai, aur tum. Kab mil rahe hain?'], ['newyear', 'Happy New Year! Resolution toh toot jaayega, chai ka plan pakka rakhte hain?'], ['newyear', 'Naya saal mubarak! 2027 ki pehli chai mere saath?'],
  ['funny', 'What’s a hill you’ll die on that nobody asked about?'], ['funny', 'Describe your last relationship as a food delivery review.'], ['funny', 'Which wedding aunty question do you fear the most?'], ['funny', 'What’s the pettiest reason you’ve unfollowed someone?'], ['funny', 'You get one superpower, but it only works in traffic. Go.'], ['funny', 'What’s your most used emoji, and what does it say about you?'],
  ['sweet', 'What’s something small that made your week better?'], ['sweet', 'Who’s your favourite person to call with good news?'], ['sweet', 'What’s a compliment you still think about?'], ['sweet', 'What did little you want to be?'], ['sweet', 'What’s a smell that takes you straight home?'], ['sweet', 'Which photo in your gallery makes you smile every time?'],
  ['deep', 'What have you changed your mind about this year?'], ['deep', 'What do people often get wrong about you?'], ['deep', 'What does a really good ordinary day look like for you?'], ['deep', 'What’s something you’re proud of that you rarely mention?'], ['deep', 'When do you feel most like yourself?'], ['deep', 'What are you learning to be better at?'],
  ['food', 'Best street food in your city? Your answer will be judged.'], ['food', 'Maggi: soupy or dry? This matters.'], ['food', 'What’s your order when you’ve had a terrible day?'], ['food', 'Whose cooking do you secretly rate above your mum’s?'], ['food', 'Which overrated dish are we cancelling together?'], ['food', 'Chai order, exact details. I’m taking notes.'],
];
const TRAITS = { plan: ['Planning', 'Neither of you needs a spreadsheet or a surprise: you plan at the same pace.', 'One of you wants a plan, the other wants a vibe. Take turns choosing.'], energy: ['Energy', 'You run on the same battery, so nobody’s dragging anybody.', 'One of you is ready to leave the party when the other just arrived. Agree on an exit time.'], romance: ['Romance', 'You want the same amount of mush, which is rarer than it sounds.', 'One of you writes paragraphs, the other sends a thumbs up. Say what you need.'], talk: ['Talking', 'You talk (or don’t) in the same rhythm. Silence won’t get weird.', 'One of you processes out loud, the other needs a minute. Give the minute.'] };
// Names a question for the answer counter.
const slug = q => 'daily-' + q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
const matchScore = (a, b) => { const ks = Object.keys(TRAITS), d = ks.map(k => [k, Math.abs(VIBES[a].t[k] - VIBES[b].t[k])]).sort((x, y) => x[1] - y[1]); return { score: Math.round(97 - d.reduce((s, x) => s + x[1], 0) * 1.7), same: d[0][0], diff: d.at(-1)[1] ? d.at(-1)[0] : null }; };

return { VIBES, QUIZ, DAILY, DATES, ICE, TRAITS, slug, matchScore };
})();
const { KNOW, KNOW_SAY, FLAMES, CRUSH, CRUSH_SAY, BIOS, VALENTINE, COUPLE, COUPLE_SAY, ASK, DARES, WRAP, WRAP_SAY, WRAPS } = (() => {
// Shared by the pages (build.mjs) and the games in the browser (games.js).
// Know-me questions: [what you answer, what your friend sees, options]. Only ever add to the END: links store positions.
const KNOW = [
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
const KNOW_SAY = [[8, 'Are you two the same person?'], [6, 'You really do listen.'], [4, 'Not bad. Not best-friend good.'], [2, 'You need to hang out more.'], [0, 'Have you two met?']];

const FLAMES = {
  F: ['Friends', 'Solid. Or the slowest love story ever.'], L: ['Lovers', 'Act normal. Act normal.'], A: ['Affection', 'Something’s there. Go find out what.'],
  M: ['Marriage', 'Slow down. Ask them for coffee first.'], E: ['Enemies', 'So, enemies to lovers, then?'], S: ['Siblings', 'Ouch. We don’t talk about this one.'],
};

// Each answer scores 0 to 3.
const CRUSH = [
  ['Who texts first?', [['Mostly them', 3], ['It’s about even', 2], ['Mostly me', 1], ['We don’t text', 0]]],
  ['How do they reply?', [['Quickly, with questions', 3], ['Slowly, but properly', 2], ['One word', 0], ['Only on stories', 1]]],
  ['Do they remember small things you said?', [['All the time', 3], ['Sometimes', 2], ['Not that I’ve noticed', 0]]],
  ['You’re both in a group. They…', [['End up next to me', 3], ['Talk to me a bit', 2], ['Treat me like everyone else', 1], ['Barely notice', 0]]],
  ['Do they make plans with just you?', [['Yes, and they turn up', 3], ['They say “we should”', 1], ['Only in a group', 1], ['No', 0]]],
  ['When you’re having a bad day, they…', [['Check on me', 3], ['Help if I ask', 2], ['Change the subject', 0], ['Wouldn’t know', 0]]],
  ['Do their friends act funny around you?', [['Yes, very', 3], ['Maybe a bit', 2], ['No', 0], ['Haven’t met them', 1]]],
];
const CRUSH_SAY = [
  [15, 'Looks like yes', 'They’re putting in effort, and effort is the best sign there is. Ask them out. Keep it small: chai, one hour, this week.'],
  [9, 'Could be', 'There’s something, but it might be friendliness. Suggest a plan with just the two of you and see if they make it happen.'],
  [4, 'Hard to say', 'You’re doing most of the work. Stop texting first for a few days and see what they do.'],
  [0, 'Probably not', 'That stings, but now you’re free to like someone who likes you back.'],
];

const BIOS = [
  ['funny', 'Will share my fries. Terms and conditions apply.'], ['funny', 'Looking for someone to send me reels at 1am and pretend it’s a personality.'], ['funny', '5’11 in shoes. Honest about the shoes.'], ['funny', 'My mother thinks I’m on LinkedIn.'], ['funny', 'Professional over-orderer. Need a partner for the leftovers.'],
  ['sweet', 'I’ll remember how you take your chai.'], ['sweet', 'Looking for my favourite notification.'], ['sweet', 'Good listener. Better if there’s cake.'], ['sweet', 'Here for long walks and longer conversations.'], ['sweet', 'Soft heart, strong opinions on biryani.'],
  ['short', 'Chai first, questions later.'], ['short', 'Mostly free on Sundays.'], ['short', 'Ask me about my last trek.'], ['short', 'Bad at bios. Good at dinner.'], ['short', 'Two truths and a lie? You go first.'],
  ['real', 'Looking for something serious, with someone who doesn’t take themselves too seriously.'], ['real', 'I work hard, call my parents, and want someone to do nothing with.'], ['real', 'Done with small talk. Tell me what you’re excited about.'], ['real', 'New in the city. Show me your favourite place to eat.'], ['real', 'I reply. That’s it, that’s the bio.'],
];

const VALENTINE = [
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
const COUPLE = ['Who falls asleep first during a movie?', 'Who says sorry first?', 'Who takes longer to get ready?', 'Who’s more likely to get you both lost?', 'Who spends more on food?', 'Who made the first move?', 'Who’s the bigger drama queen?', 'Who’d survive longer without their phone?'];
const COUPLE_SAY = [[8, 'Same brain, two bodies.'], [6, 'You’ve been paying attention.'], [4, 'You agree on the important stuff. Probably.'], [0, 'Are you two in the same relationship?']];
const ASK = [
  ['Easy', ['What’s the best thing that happened to you this week?', 'What did you think of me the first time we met?', 'Which of my friends do you like the most?', 'What song makes you think of me?', 'What do I do that always makes you laugh?']],
  ['Flirty', ['When did you know you liked me?', 'What should I wear on our next date?', 'What’s one thing you’ve been too shy to tell me?', 'Where would you like our next kiss to be?', 'Which photo of me do you look at the most?']],
  ['Deep', ['What makes you feel loved, on an ordinary day?', 'What’s something you’re scared to ask me for?', 'What did your parents teach you about love, good or bad?', 'What do you need when you’re upset: space or a hug?', 'What would you like us to do differently?']],
  ['The future', ['Which city would you live in with me?', 'How do you want us to handle money?', 'Do you want kids? No wrong answer.', 'How involved should our families be?', 'What does a good Tuesday look like when we’re 60?']],
  ['Long distance', ['What’s the hardest hour of the day without me?', 'Do you prefer a long call or lots of small ones?', 'What’s the first thing we’ll eat when we meet?', 'What do you miss that I wouldn’t guess?', 'When are we meeting next? Pick a date.']],
];

// [truths, dares] for each group. Keep them clean, legal and safe to do indoors.
const DARES = {
  friends: [['What’s the last lie you told someone in this room?', 'Who here would you call at 3am?', 'What’s the worst date you’ve been on?', 'What’s the most embarrassing thing in your search history this week?', 'Who was your first crush, and do they know?', 'What’s a compliment you’ve never forgotten?', 'What do you pretend to like?', 'Which friend’s ex did you never like?', 'What’s the longest you’ve gone without a bath?', 'What’s a habit you hide from your family?', 'When did you last cry, and why?', 'What would you do if nobody could judge you?'],
    ['Do your best Bollywood entrance.', 'Speak only in song lyrics until your next turn.', 'Let the group choose your profile photo for an hour.', 'Imitate someone in the room until they’re guessed.', 'Call a family member and tell them you love them.', 'Sell the nearest object to the group in 30 seconds.', 'Show the last photo in your gallery.', 'Dance for 20 seconds with no music.', 'Say something nice to each person here.', 'Do your worst accent for two turns.', 'Tell a joke. Keep going until someone laughs.', 'Make chai or fetch snacks for everyone.']],
  couple: [['What did you tell your friends about me after we met?', 'When did you first want to kiss me?', 'What’s something I do that you secretly love?', 'What were you most nervous about on our first date?', 'Which of my habits took some getting used to?', 'What’s a memory of us you replay?', 'What do you wish I asked you more often?', 'What’s one thing we should do again?', 'When did you last feel proud of me?', 'What would you change about our weekends?', 'What’s the sweetest thing I’ve done for you?', 'What are you looking forward to with us?'],
    ['Send me the first photo you ever saved of me.', 'Slow dance with me for one full song.', 'Give me a two-minute shoulder rub.', 'Describe me in three words, no thinking.', 'Recreate our first photo together.', 'Plan our next date in 60 seconds, out loud.', 'Write me a two-line poem right now.', 'Let me pick your outfit tomorrow.', 'Look into my eyes for a minute without laughing.', 'Do your best impression of me.', 'Leave me a voice note to open tomorrow.', 'Feed me the next thing we eat.']],
};

// Dating wrapped: [key, question, answers, label on the card]
const WRAP = [
  ['w26-dates', 'How many first dates in 2026?', ['None', '1 or 2', '3 to 5', 'More than 5'], 'First dates'],
  ['w26-crush', 'How many crushes?', ['Zero, very peaceful', 'One, very serious', 'Two or three', 'Lost count'], 'Crushes'],
  ['w26-talk', 'Longest talking stage?', ['Never had one', 'A few weeks', 'A few months', 'Still in it'], 'Longest talking stage'],
  ['w26-ghost', 'Any ghosting?', ['Got ghosted', 'Did the ghosting', 'Both, sorry', 'None at all'], 'Ghosting'],
  ['w26-food', 'What got you through it?', ['Chai', 'Momos', 'Biryani', 'Maggi at 2am'], 'Powered by'],
  ['w26-next', 'What’s the plan for 2027?', ['Texting first', 'No more “hey”', 'Fewer dates, better ones', 'Meeting my person'], 'In 2027'],
];
// The first rule that fits names your year.
const WRAP_SAY = [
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
const WRAPS = {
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

return { KNOW, KNOW_SAY, FLAMES, CRUSH, CRUSH_SAY, BIOS, VALENTINE, COUPLE, COUPLE_SAY, ASK, DARES, WRAP, WRAP_SAY, WRAPS };
})();
const { games } = (() => {

function games({ $, $$, el, store, share, whatsapp, base, cleanName, wait, toast, counted, agree, savePng }) {
  const hash = new URLSearchParams(location.hash.slice(1));
  const send = (root, text, url) => { $('.ask', root).onclick = () => share(text(), url()); const wa = $('.wa', root); wa.href = whatsapp(text(), url()); };
  const go = n => { scrollTo({ top: 0 }); n.setAttribute('tabindex', '-1'); n.focus({ preventScroll: true }); };
  // Shows one question at a time and hands back the picks.
  function ask(root, list, done, back) {
    const picks = [];
    const step = () => {
      const i = picks.length; if (i === list.length) { root.hidden = true; return done(picks); }
      root.hidden = false; $('.count', root).textContent = `Question ${i + 1} of ${list.length}`; $('.bar i', root).style.width = `${(i + 1) / (list.length + 1) * 100}%`;
      const big = $('.big', root); big.textContent = list[i][0];
      $('.choices', root).replaceChildren(...list[i][1].map((t, k) => { const b = el('button', { className: 'choice', textContent: t }); b.onclick = () => { picks.push(k); step(); }; return b; }));
      big.focus({ preventScroll: true });
    };
    $('.back', root).onclick = () => { if (picks.length) { picks.pop(); step(); } else { root.hidden = true; back(); } };
    step();
  }

  /* How well do you know me? The answers travel in the link after the #, so nothing is sent to us. */
  const know = $('#know');
  if (know) {
    const N = 8, mix = i => (i * 7 + 3) % 4; // stops a friend reading the answers straight off the link
    const pack = (ids, picks) => ids.map((q, i) => q.toString(36) + ((picks[i] + mix(i + q)) % 4)).join('');
    const unpack = s => { if (!/^([0-9a-z][0-3]){8}$/.test(s || '')) return null; const out = s.match(/../g).map((p, i) => { const q = parseInt(p[0], 36); return [q, (+p[1] - mix(i + q) % 4 + 4) % 4]; }); return out.every(([q]) => KNOW[q]) && new Set(out.map(o => o[0])).size === N ? out : null; };
    const quiz = unpack(hash.get('k')), who = cleanName(hash.get('n')) || 'your friend';
    const [intro, asking, made, result] = ['.intro', '.asking', '.made', '.result'].map(s => $(s, know));
    const show = n => { [intro, asking, made, result].forEach(x => x.hidden = x !== n); };
    const name = $('#kn', know); name.value = store.get('name', '');
    const make = () => {
      const mine = cleanName(name.value); if (!mine) { $('.need', know).hidden = false; name.focus(); return; }
      $('.need', know).hidden = true; store.set('name', mine);
      const ids = [...KNOW.keys()]; for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } ids.length = N;
      show(asking);
      ask(asking, ids.map(q => [KNOW[q][0], KNOW[q][2]]), picks => {
        show(made); const url = `${base}know-me.html#k=${pack(ids, picks)}&n=${encodeURIComponent(mine)}`;
        send(made, () => 'How well do you know me? 8 questions, no cheating.', () => url); store.set('know', url); go($('h2', made));
      }, () => show(intro));
    };
    $('.go', know).onclick = make; name.onkeydown = e => { if (e.key === 'Enter') make(); };
    if (quiz) {
      $('h1', intro).textContent = `How well do you know ${who}?`; $('.lead', intro).textContent = '8 questions. Guess what they said.'; $('.own', intro).hidden = true; $('.play', intro).hidden = false;
      $('.play', intro).onclick = () => { show(asking); ask(asking, quiz.map(([q]) => [KNOW[q][1].replace('{n}', who), KNOW[q][2]]), picks => {
        show(result); const right = quiz.filter(([, a], i) => a === picks[i]).length;
        $('.score', result).textContent = `${right}/${N}`; $('.say-it', result).textContent = KNOW_SAY.find(([min]) => right >= min)[1];
        $('.review', result).replaceChildren(...quiz.map(([q, a], i) => el('li', { className: a === picks[i] ? 'yes' : 'no' }, el('span', { textContent: KNOW[q][1].replace('{n}', who) }), el('b', { textContent: KNOW[q][2][a] }), a === picks[i] ? el('small', { textContent: 'You got it' }) : el('small', { textContent: `You said “${KNOW[q][2][picks[i]]}”` }))));
        $('.tell', result).textContent = `Send ${who} your score`; $('.tell', result).onclick = () => share(`I got ${right}/${N} on your quiz. Now try mine:`, `${base}know-me.html`);
        go($('.score', result));
      }, () => show(intro)); };
      $('.mine', result).onclick = () => { history.replaceState(null, '', location.pathname); show(intro); $('h1', intro).textContent = 'Now make yours'; $('.lead', intro).textContent = 'Answer 8 questions, then see who really knows you.'; $('.own', intro).hidden = false; $('.play', intro).hidden = true; go($('h1', intro)); };
    }
    $('.again', made).onclick = () => show(intro);
  }

  /* FLAMES */
  const fl = $('#flames');
  if (fl) {
    const [a, b] = $$('input', fl), out = $('.result', fl); let run = 0;
    const letters = s => [...s.normalize('NFD').toLowerCase()].filter(c => /[\p{L}\p{Mc}]/u.test(c));
    fl.onsubmit = async e => {
      e.preventDefault(); const id = ++run, x = letters(a.value), y = letters(b.value), err = $('.need', fl);
      err.hidden = !!(x.length && y.length); if (!err.hidden) return;
      for (let i = x.length - 1; i >= 0; i--) { const j = y.indexOf(x[i]); if (j >= 0) { x.splice(i, 1); y.splice(j, 1); } }
      const count = x.length + y.length; out.hidden = false; const done = $('.done', fl); done.hidden = true;
      $('.left', fl).textContent = count ? `${count} letters left after cancelling the ones you share.` : 'Every letter cancels out. That’s so rare we’re calling it.';
      const tiles = $$('.tiles i', fl); tiles.forEach(t => t.className = '');
      const ring = [...'FLAMES']; let at = 0;
      if (count) while (ring.length > 1) { at = (at + count - 1) % ring.length; const [gone] = ring.splice(at, 1); await wait(100); if (id !== run) return; tiles['FLAMES'.indexOf(gone)].className = 'gone'; }
      const r = count ? ring[0] : 'L'; tiles['FLAMES'.indexOf(r)].className = 'win'; $('.r', fl).textContent = FLAMES[r][0]; $('.r-line', fl).textContent = FLAMES[r][1]; done.hidden = false;
      send(done, () => `I got “${FLAMES[r][0]}” on FLAMES. Try yours:`, () => base + 'flames.html');
      out.scrollIntoView({ block: 'nearest' });
    };
  }

  /* Does my crush like me? */
  const cr = $('#crush');
  if (cr) {
    const [intro, asking, result] = ['.intro', '.asking', '.result'].map(s => $(s, cr));
    const start = () => { intro.hidden = result.hidden = true; ask(asking, CRUSH.map(([q, o]) => [q, o.map(x => x[0])]), picks => {
      const n = picks.reduce((t, p, i) => t + CRUSH[i][1][p][1], 0), [, h, t] = CRUSH_SAY.find(([min]) => n >= min);
      result.hidden = false; $('.r', cr).textContent = h; $('.r-line', cr).textContent = t; $('.meter i', cr).style.width = `${Math.max(4, Math.round(n / 21 * 100))}%`;
      send(result, () => `Does my crush like me? I got “${h}”. Try yours:`, () => base + 'does-my-crush-like-me.html'); go($('.r', cr));
    }, () => { intro.hidden = false; }); };
    $('.go', cr).onclick = start; $('.redo', cr).onclick = start;
  }

  /* Couple quiz: two people, one phone. Nothing is saved. */
  const co = $('#couple');
  if (co) {
    const [intro, pass, asking, result] = ['.intro', '.pass', '.asking', '.result'].map(s => $(s, co)), show = n => [intro, pass, asking, result].forEach(x => x.hidden = x !== n);
    const [a, b] = $$('input', co);
    intro.onsubmit = e => {
      e.preventDefault(); const names = [cleanName(a.value), cleanName(b.value)], bad = !names[0] || !names[1] || names[0].toLowerCase() === names[1].toLowerCase();
      $('.need', co).hidden = !bad; if (bad) return;
      const turn = (n, done) => { show(pass); $('.p-name', co).textContent = `${names[n]}, you’re up`; go($('.p-name', co)); $('.ready', co).onclick = () => { show(asking); ask(asking, COUPLE.map(q => [q, names]), done, () => turn(n, done)); }; };
      turn(0, one => turn(1, two => {
        const same = one.filter((p, i) => p === two[i]).length; show(result);
        $('.score', result).textContent = `${same}/${COUPLE.length}`; $('.say-it', result).textContent = COUPLE_SAY.find(([min]) => same >= min)[1];
        $('.review', result).replaceChildren(...COUPLE.map((q, i) => el('li', { className: one[i] === two[i] ? 'yes' : 'no' }, el('span', { textContent: q }), el('b', { textContent: one[i] === two[i] ? names[one[i]] : 'You don’t agree' }), el('small', { textContent: one[i] === two[i] ? 'You both said so' : `${names[0]} said ${names[one[i]]}. ${names[1]} said ${names[two[i]]}.` }))));
        send(result, () => `We agreed on ${same}/${COUPLE.length} in the couple quiz. Beat us:`, () => base + 'couple-quiz.html'); go($('.score', result));
      }));
    };
    $('.redo', result).onclick = () => { show(intro); go($('h1', intro)); };
  }

  /* Days together. Day counts use UTC dates so clock changes can't shift them. */
  const dy = $('#days');
  if (dy) {
    const DAY = 864e5, input = $('input', dy), out = $('.result', dy), now = () => { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); };
    const nice = t => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), many = (n, w) => `${n.toLocaleString('en-IN')} ${w}${n === 1 ? '' : 's'}`;
    const plusMonths = (t, m) => { const d = new Date(t), last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m + 1, 0)).getUTCDate(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, Math.min(d.getUTCDate(), last)); };
    input.max = new Date(now()).toISOString().slice(0, 10);
    const count = () => {
      const start = Date.parse(input.value), today = now(), bad = !(start <= today) || start < Date.UTC(1940, 0, 1); $('.need', dy).hidden = !bad; out.hidden = bad; if (bad) return false;
      const n = Math.round((today - start) / DAY); let m = 0; while (plusMonths(start, m + 1) <= today) m++;
      const y = Math.floor(m / 12), rest = Math.round((today - plusMonths(start, m)) / DAY), parts = [y && many(y, 'year'), m % 12 && many(m % 12, 'month'), rest && many(rest, 'day')].filter(Boolean);
      $('.score', out).textContent = n ? many(n, 'day') : 'Day zero'; $('.long', out).textContent = n ? (m ? `That’s ${parts.join(', ')}.` : 'Still brand new.') : 'It starts today.';
      const mark = [50, 100, 200, 365, 500, 1000].find(x => x > n) || (Math.floor(n / 1000) + 1) * 1000, ann = plusMonths(start, (y + 1) * 12), left = t => Math.round((t - today) / DAY);
      $('.next-up', out).replaceChildren(...[[many(mark, 'day'), start + mark * DAY], [`${y + 1}-year anniversary`, ann]].sort((a, b) => a[1] - b[1]).map(([w, t]) => el('li', {}, el('b', { textContent: w }), el('span', { textContent: `${nice(t)}, ${left(t) === 1 ? 'tomorrow' : `in ${many(left(t), 'day')}`}` }))));
      send(out, () => n ? `We’ve been together ${many(n, 'day')}. Count yours:` : 'It’s day zero for us. Count yours:', () => base + 'days-together.html'); return true;
    };
    const saved = store.get('since', ''); if (saved) { input.value = saved; if (!count()) input.value = ''; }
    dy.onsubmit = e => { e.preventDefault(); if (count()) { store.set('since', input.value); out.scrollIntoView({ block: 'nearest' }); } };
    $('.forget', dy).onclick = () => { store.set('since', ''); input.value = ''; out.hidden = true; input.focus(); };
  }

  /* Truth or dare: nothing repeats until every card in that pile has been seen */
  const td = $('#dare');
  if (td) {
    let who = 'friends'; const piles = {};
    $$('[data-who]', td).forEach(b => b.onclick = () => { who = b.dataset.who; $$('[data-who]', td).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.kind', td).textContent = 'Pass the phone, then pick.'; $('.big', td).textContent = 'Ready?'; });
    $$('[data-pick]', td).forEach(b => b.onclick = () => { const k = +b.dataset.pick, id = who + k; if (!piles[id]?.length) piles[id] = [...DARES[who][k]]; const pile = piles[id]; $('.kind', td).textContent = k ? 'Dare' : 'Truth'; $('.big', td).textContent = pile.splice(Math.floor(Math.random() * pile.length), 1)[0]; });
    $('.ask', td).onclick = () => share('Truth or dare?', base + 'truth-or-dare.html');
  }

  /* Dating, relationship and crush wrapped: six taps, then a story card */
  const wr = $('#wrapped');
  if (wr) {
    const asking = $('.asking', wr), out = $('.result', wr), intro = $('.intro', wr);
    let W = WRAPS.dating, kind = 'dating';
    const start = k => { kind = k; W = WRAPS[k]; intro.hidden = out.hidden = true; ask(asking, W.q.map(w => [w[1], w[2]]), done, () => { asking.hidden = true; intro.hidden = false; }); };
    async function draw(p, title) {
      const c = $('canvas', wr), x = c.getContext('2d'); await Promise.all([document.fonts.load('100px "DM Serif Display"'), document.fonts.load('600 50px Figtree')]);
      const fit = (t, size, font, max) => { do x.font = font(size -= 2); while (x.measureText(t).width > max); }, serif = s => `${s}px "DM Serif Display"`, sans = s => `600 ${s}px Figtree`;
      x.fillStyle = '#6D2963'; x.fillRect(0, 0, 1080, 1920); x.textAlign = 'left'; x.fillStyle = '#EBCFE6'; x.font = sans(50); x.fillText(W.card, 90, 260);
      x.fillStyle = '#fff'; const words = title.split(' '), cut = title.length > 13 ? Math.ceil(words.length / 2) : words.length, rows = [words.slice(0, cut), words.slice(cut)].map(w => w.join(' ')).filter(Boolean);
      rows.forEach((t, i) => { fit(t, 172, serif, 900); x.fillText(t, 90, 430 + i * 160); });
      W.q.forEach(([, , a, label], i) => { const y = 760 + i * 150; x.fillStyle = '#EBCFE6'; x.font = sans(38); x.fillText(label, 90, y); x.fillStyle = '#fff'; fit(a[p[i]], 64, sans, 900); x.fillText(a[p[i]], 90, y + 66); });
      x.fillStyle = '#FF9AA8'; x.fillRect(0, 1690, 1080, 230); x.fillStyle = '#2A0F26'; x.font = sans(44); x.fillText('Make yours', 90, 1780); x.font = serif(76); x.fillText('xupid.in/wrapped', 90, 1856);
      c.setAttribute('aria-label', `Your story card. ${title}. ${W.q.map((w, i) => `${w[3]}: ${w[2][p[i]]}`).join('. ')}.`);
    }
    function done(p) {
      const [, title, line] = W.say.find(r => r[0](p)); out.hidden = false; $('h2', out).textContent = title; $('.line', out).textContent = line; $('.votes', out).textContent = '';
      const told = r => { const t = agree(r['w26-dates'], p[0]); $('.votes', out).textContent = t && 'First dates: ' + t; };
      if (kind !== 'dating') { /* not counted */ } else if (store.get('w26')) counted(['w26-dates'], true).then(told); else { store.set('w26', 1); counted(W.q.map((w, i) => [w[0], p[i]])).then(told); }
      $('.solo', out).hidden = kind === 'relationship'; $('.duo', out).hidden = kind !== 'relationship';
      const ready = draw(p, title), name = W.file; $('.save', out).onclick = async () => { await ready; savePng($('canvas', wr), name); };
      send(out, () => `${W.text}: “${title}”. Make yours:`, () => base + 'dating-wrapped.html' + (kind === 'dating' ? '' : '#' + kind)); go($('h2', out));
    }
    $$('[data-kind]', wr).forEach(b => b.onclick = () => start(b.dataset.kind));
    $('.redo', out).onclick = () => { out.hidden = true; intro.hidden = false; go($('h1', intro)); };
    if (Object.hasOwn(WRAPS, location.hash.slice(1))) start(location.hash.slice(1)); // a friend's link opens the same kind of card
  }

  /* Valentine Week countdown, in local time */
  const val = $('#countdown');
  if (val) {
    const now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), next = VALENTINE.find(v => Date.parse(v[0]) >= today);
    if (next) { const d = Math.round((Date.parse(next[0]) - today) / 864e5); val.textContent = d ? `${d} ${d === 1 ? 'day' : 'days'} to ${next[1]}` : `Today is ${next[1]}`; val.hidden = false; $(`[data-day="${next[0]}"]`)?.classList.add('next-day'); }
  }
  $$('[data-copy]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Copied'); } catch { toast('Couldn’t copy. Press and hold the text instead.'); } });
}

return { games };
})();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('xupid.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('xupid.' + k, JSON.stringify(v)); } catch { /* private mode: the page still works, it just won't remember */ } },
};
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, still ? Math.min(ms, 150) : ms));
const base = location.origin + location.pathname.replace(/[^/]*$/, '');

function toast(text) {
  $('.toast')?.remove();
  const t = el('div', { className: 'toast', role: 'status', textContent: text });
  document.body.append(t); setTimeout(() => t.remove(), 2600);
}
async function copy(text, done = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(done); }
  catch {
    const t = el('textarea', { value: text }); document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); toast(ok ? done : 'Couldn’t copy. Press and hold the text instead.');
  }
}
async function share(text, url) {
  if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy(`${text} ${url}`, 'Link copied. Paste it anywhere.');
}
const whatsapp = (text, url) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
/* Anonymous totals. Only counted on the real site, once per question per browser, and never by automated browsers. */
const counted = async (picks, look) => {
  if (location.hostname !== 'xupid.in' || (navigator.webdriver && !look)) return {};
  try { const r = await fetch('/count' + (look ? '?k=' + picks.join() : ''), look ? {} : { method: 'POST', body: JSON.stringify(picks), keepalive: true }); return r.ok ? await r.json() : {}; } catch { return {}; }
};
// Says nothing until enough people have answered to mean something.
const agree = (row, i) => { const n = (row || []).reduce((a, b) => a + b, 0); return n < 50 ? '' : `${Math.round(row[i] / n * 100)}% picked the same, out of ${n.toLocaleString('en-IN')} answers.`; };
async function savePng(c, name) {
  const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], `${name}.png`, { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = el('a', { href: URL.createObjectURL(blob), download: file.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Story card saved');
}
const pickNew = (list, last) => { if (list.length < 2) return list[0]; let x; do x = list[Math.floor(Math.random() * list.length)]; while (x === last); return x; };

/* Menu and sticky bar */
const menu = $('.menu-btn'), nav = $('nav.main');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
const sticky = $('.sticky');
if (sticky && !sessionStorage.getItem('xupid.bar')) {
  addEventListener('scroll', () => sticky.classList.toggle('show', scrollY > 700 && !sessionStorage.getItem('xupid.bar')), { passive: true });
  $('.x', sticky).onclick = () => { sessionStorage.setItem('xupid.bar', '1'); sticky.classList.remove('show'); };
}
$$('[data-share]').forEach(b => b.onclick = () => share(b.dataset.share, base + (b.dataset.path || '')));

/* Fetches a page the moment a finger or mouse goes near its link, and the main buttons on screen early, so the next page opens at once. */
const near = new Set([location.pathname]), saving = navigator.connection?.saveData;
const early = a => { if (a.origin !== location.origin || near.has(a.pathname) || !/(^\/|\/join|\.html)$/.test(a.pathname)) return; near.add(a.pathname); fetch(a.pathname).catch(() => near.delete(a.pathname)); };
['pointerover', 'touchstart', 'focusin'].forEach(k => document.addEventListener(k, e => { const a = e.target.closest?.('a[href]'); if (a) early(a); }, { passive: true }));
if (!saving && 'IntersectionObserver' in window) addEventListener('load', () => setTimeout(() => {
  const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting && near.size < 7) { seen.unobserve(x.target); early(x.target); } }));
  $$('main a.btn[href], nav.main a[href]').forEach(a => seen.observe(a));
}, 300));


/* Daily question. Days are counted in local time so it changes at midnight. */
const daily = $('#daily');
if (daily) {
  const now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  const [q, a, b] = DAILY[day % DAILY.length];
  const log = store.get('daily', {});
  // Counts answered days. One missed day in a row is forgiven, two end the streak.
  const streak = () => { let d = day in log ? day : day - 1, n = 0, missed = 0; while (missed < 2) { if (d-- in log) { n++; missed = 0; } else missed++; } return n; };
  $('.big', daily).textContent = q;
  const btns = $$('.choice', daily), out = $('.after', daily);
  btns.forEach((x, i) => { x.textContent = [a, b][i]; x.onclick = () => { const first = !(day in log); log[day] = i; store.set('daily', log); show(); if (first) counted([[slug(q), i]]).then(votes); }; });
  let row; const votes = r => { row = r[slug(q)] || row; $('.votes', daily).textContent = day in log ? agree(row, log[day]) : ''; };
  function show() {
    const done = day in log, n = streak();
    btns.forEach((x, i) => x.setAttribute('aria-pressed', log[day] === i));
    out.hidden = !done;
    votes({});
    if (done) {
      $('.streak', daily).textContent = n > 1 ? `${n} days and counting. Miss one and you keep your streak.` : 'That’s day one. Next question at midnight.';
      const text = `${q} I said “${[a, b][log[day]]}”. What about you?`;
      $('.ask', daily).onclick = () => share(text, base + 'daily.html'); $('.wa', daily).href = whatsapp(text, base + 'daily.html');
    }
    const w = $('.week', daily);
    if (w) w.replaceChildren(...Array.from({ length: 7 }, (_, i) => { const d = day - 6 + i, on = d in log; const li = el('li', { className: on ? 'on' : '', textContent: new Date(d * 864e5).toLocaleDateString('en-IN', { weekday: 'narrow', timeZone: 'UTC' }) }); li.setAttribute('aria-label', new Date(d * 864e5).toLocaleDateString('en-IN', { weekday: 'long', timeZone: 'UTC' }) + (on ? ', answered' : ', not answered')); return li; }));
  }
  show(); if (day in log) counted([slug(q)], true).then(votes);
}

/* Quiz */
// The same badge names the app uses.
const BADGE = { talk: ['Texting style', 'Short & sweet', 'Bit of both', 'Storyteller'], energy: ['Weekends', 'Cosy homebody', 'Bit of both', 'Out & about'], plan: ['Making calls', 'Goes with the gut', 'Depends', 'The planner'], romance: ['Feelings', 'Keeps it cool', 'Shares when ready', 'Out loud'] };
const quiz = $('#quiz');
const hash = new URLSearchParams(location.hash.slice(1));
const cleanName = s => (s || '').replace(/[^\p{L}\p{M} .'-]/gu, '').trim().slice(0, 20);
const friend = Object.hasOwn(VIBES, hash.get('v') || '') ? { vibe: hash.get('v'), name: cleanName(hash.get('n')) || 'Your friend' } : null;
if (quiz) {
  const ask = $('.asking', quiz), res = $('.result', quiz), intro = $('.intro', quiz);
  let picks = [];
  if (friend) { $('h1', quiz).textContent = `${friend.name} wants to check your vibe`; $('.lead', quiz).textContent = `They got ${VIBES[friend.vibe].name}. Answer seven questions to see how well you two match.`; }
  const saved = store.get('vibe');
  if (Object.hasOwn(VIBES, saved || '')) { $('.resume', quiz).hidden = false; $('.resume', quiz).onclick = () => finish(saved); }
  $('.go', quiz).onclick = () => { picks = []; intro.hidden = true; step(); };
  $('.back', quiz).onclick = () => { if (picks.length) { picks.pop(); step(); } else { ask.hidden = true; intro.hidden = false; } };
  $('.redo', quiz).onclick = () => { picks = []; res.hidden = true; step(); };
  function step() {
    const i = picks.length;
    if (i === QUIZ.length) {
      const n = {}; picks.forEach((v, k) => n[v] = (n[v] || 0) + 1 + k / 100); // later answers break ties
      const v = Object.keys(n).sort((x, y) => n[y] - n[x])[0]; store.set('vibe', v); if (!store.get('vibeCounted')) { store.set('vibeCounted', 1); counted([['vibe', Object.keys(VIBES).indexOf(v)]]); } return finish(v);
    }
    ask.hidden = false; $('.bar i', ask).style.width = `${(i + 1) / (QUIZ.length + 1) * 100}%`;
    $('.count', ask).textContent = `Question ${i + 1} of ${QUIZ.length}`;
    const big = $('.big', ask); big.textContent = QUIZ[i][0];
    $('.choices', ask).replaceChildren(...QUIZ[i][1].map(([t, v]) => { const b = el('button', { className: 'choice', textContent: t }); b.onclick = () => { picks.push(v); step(); }; return b; }));
    big.focus({ preventScroll: true });
  }
  function finish(v) {
    const V = VIBES[v]; intro.hidden = ask.hidden = true; res.hidden = false; quiz.style.background = V.color; $('header.top').style.setProperty('--head', V.color);
    const h = $('.r-name', res); h.textContent = V.name; $('.r-you', res).textContent = `You’re ${V.name}.`; $('.r-line', res).textContent = V.line; $('.r-about', res).textContent = V.about; $('.r-date', res).textContent = V.date;
    $('.badges', res).replaceChildren(...Object.keys(BADGE).map(k => { const [label, lo, mid, hi] = BADGE[k], n = V.t[k]; return el('li', {}, el('span', { textContent: label }), el('b', { textContent: n > 5 ? hi : n < 5 ? lo : mid })); }));
    const name = $('#you', res); name.value = store.get('name', '');
    const link = () => { const n = cleanName(name.value); store.set('name', n); return `${base}quiz.html#v=${v}${n ? '&n=' + encodeURIComponent(n) : ''}`; };
    const text = `I’m ${V.name} on Xupid: “${V.line}” Take the quiz and see how well we match.`;
    const wa = $('.wa', res), upd = () => wa.href = whatsapp(text, link()); name.oninput = upd; upd();
    $('.ask', res).onclick = () => share(text, link());
    $('.save', res).onclick = () => saveCard(v);
    const m = $('.versus', res); m.hidden = !friend; if (friend) versus(m, v, friend.vibe, 'You', friend.name);
    scrollTo({ top: 0 }); h.focus({ preventScroll: true });
  }
  async function saveCard(v) {
    const V = VIBES[v], c = el('canvas', { width: 1080, height: 1920 }), x = c.getContext('2d');
    await document.fonts.load('100px "DM Serif Display"'); await document.fonts.load('600 50px Figtree');
    x.fillStyle = '#6D2963'; x.fillRect(0, 0, 1080, 1920); x.fillStyle = '#fff'; x.textAlign = 'center';
    x.font = '600 56px Figtree'; x.fillText('My dating vibe is', 540, 270);
    let size = 236; do x.font = `${size -= 6}px "DM Serif Display"`; while (x.measureText(V.name).width > 940); x.fillText(V.name, 540, 480);
    x.font = '600 52px Figtree'; x.fillText(V.line, 540, 590);
    const img = new Image(); img.src = '/assets/cupid-aiming.png'; await img.decode();
    const t = el('canvas', { width: 610, height: 768 }), y = t.getContext('2d'); y.drawImage(img, 0, 0, 610, 768); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, 610, 768); x.drawImage(t, 235, 710);
    x.font = '600 58px Figtree'; x.fillText('What’s yours?', 540, 1640); x.font = '130px "DM Serif Display"'; x.fillText('xupid.in', 540, 1790);
    await savePng(c, `xupid-${v}`);
  }
}

/* Two-person match */
function versus(root, a, b, an, bn) {
  const r = matchScore(a, b);
  $('.v-who', root).textContent = `${an} (${VIBES[a].name}) and ${bn} (${VIBES[b].name})`;
  $('.score', root).textContent = r.score + '%'; $('.v-same', root).textContent = TRAITS[r.same][1];
  $('.v-diff', root).textContent = r.diff ? TRAITS[r.diff][2] : 'Same vibe, same blind spots. Get a friend to break your ties.'; $('.v-date', root).textContent = VIBES[a === b ? a : b].date;
}
const comp = $('#compat');
if (comp) {
  const [a, b] = $$('select', comp), out = $('.versus', comp);
  [a, b].forEach(s => s.append(...Object.entries(VIBES).map(([k, v]) => el('option', { value: k, textContent: v.name }))));
  const mine = store.get('vibe'); a.value = Object.hasOwn(VIBES, mine || '') ? mine : 'chai'; b.value = 'rain';
  comp.onsubmit = e => { e.preventDefault(); versus(out, a.value, b.value, 'You', 'them'); out.hidden = false; out.scrollIntoView({ block: 'nearest' }); };
  $('.ask', comp).onclick = () => share(`We’re a ${matchScore(a.value, b.value).score}% match on Xupid. Check yours:`, base + 'compatibility.html');
}

/* Date ideas and icebreakers share one picker */
const picker = $('#picker');
if (picker) {
  const kind = picker.dataset.kind, key = 'saved.' + kind;
  const state = {}; let cur, saved = store.get(key, []);
  const pool = () => kind === 'dates' ? DATES.filter(d => (!state.budget || d[1] <= +state.budget - 1) && (!state.mood || d[2] === state.mood)).map(d => d[0]) : ICE.filter(i => !state.mood || i[0] === state.mood).map(i => i[1]);
  const next = () => { const p = pool(); cur = p.length ? pickNew(p, cur) : null; $('.big', picker).textContent = cur || 'Nothing fits both of those. Try a bigger budget or another mood.'; $$('.needs', picker).forEach(b => b.disabled = !cur); mark(); };
  const mark = () => { const s = $('.keep', picker); s.textContent = saved.includes(cur) ? 'Saved' : 'Save'; s.setAttribute('aria-pressed', saved.includes(cur)); };
  const list = () => { $('.saved-wrap', picker).hidden = !saved.length; $('.saved', picker).replaceChildren(...saved.map(t => { const b = el('button', { className: 'btn small line', textContent: 'Remove' }); b.setAttribute('aria-label', 'Remove: ' + t); b.onclick = () => { saved = saved.filter(x => x !== t); store.set(key, saved); list(); mark(); }; return el('li', {}, el('span', { textContent: t }), b); })); };
  $$('.chip', picker).forEach(c => { c.onclick = () => { const g = c.dataset.group; state[g] = c.dataset.v; $$(`.chip[data-group=${g}]`, picker).forEach(o => o.setAttribute('aria-pressed', o === c)); next(); }; });
  $('.next', picker).onclick = next;
  $('.keep', picker).onclick = () => { saved = saved.includes(cur) ? saved.filter(x => x !== cur) : [...saved, cur]; store.set(key, saved); list(); mark(); };
  $('.copy', picker).onclick = () => copy(cur);
  $('.ask', picker).onclick = () => share(kind === 'dates' ? `Date idea: ${cur} You in?` : cur, base + (kind === 'dates' ? 'date-ideas.html' : 'icebreakers.html'));
  list(); next();
}

/* Download page: install the web version where the browser supports it */
const inst = $('#install');
if (inst) {
  let evt; const btn = $('button', inst), how = $('.how', inst);
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); evt = e; });
  addEventListener('appinstalled', () => { how.hidden = false; how.textContent = 'Added. Look for the x on your home screen.'; });
  btn.onclick = async () => {
    if (evt) { evt.prompt(); await evt.userChoice; evt = null; return; }
    how.hidden = false;
    how.textContent = ios ? 'In Safari, tap the Share button, then “Add to Home Screen”.' : 'Open your browser’s menu, then choose “Install” or “Add to Home screen”.';
  };
}

/* Waitlist */
const join = $('#join');
if (join) {
  const f = $('form', join), who = $('#jn', join), box = $('#jc', join), oops = $('.oops', join), go = $('button', f);
  const done = () => { $('.ask-in', join).hidden = true; $('.is-in', join).hidden = false; $('.is-in h2', join).focus(); };
  if (location.search === '?in') done();
  if (location.search === '?check') oops.textContent = 'Check your name and number.';
  f.onsubmit = async e => {
    e.preventDefault();
    if (go.disabled) return;
    oops.textContent = '';
    if (!who.value.trim()) { oops.textContent = 'Add your name.'; return who.focus(); }
    go.disabled = true;
    let code = 0;
    try { code = (await fetch('/join-list', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: who.value, phone: box.value }) })).status; } catch {}
    go.disabled = false;
    if (code === 200) return done();
    oops.textContent = code === 400 ? 'Check your name and 10-digit mobile number.' : 'That didn’t save. Try again in a minute.'; box.focus();
  };
}

/* Contact form opens the visitor's own email app */
const cf = $('#contact-form');
if (cf) cf.onsubmit = e => { e.preventDefault(); const d = new FormData(cf); location.href = `mailto:${cf.dataset.to}?subject=${encodeURIComponent(d.get('topic'))}&body=${encodeURIComponent(d.get('message'))}`; };

games({ $, $$, el, store, share, whatsapp, base, cleanName, wait, toast, counted, agree, savePng });

/* Keep pages on the visitor's device, so the next visit opens without waiting for the line. See sw.js. */
if (location.hostname === 'xupid.in' && 'serviceWorker' in navigator) {
  const keep = () => setTimeout(() => navigator.serviceWorker.register('/sw.js').catch(() => {}), 1500);
  if (document.readyState === 'complete') keep(); else addEventListener('load', keep);
}
