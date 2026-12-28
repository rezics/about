import type { MiniSite } from '../schema';
import type { AnimeStrings } from './anime';

const site: MiniSite<AnimeStrings> = {
  id: 'anime',
  base: '/anime/',
  name: 'Anime',
  theme: { kind: 'anime' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Anime and the music in a scene',
        description:
          'Trace a melody through a fictional episode. Compare two cues, check the cut and follow a recording back to the scene.',
      },
    },
    {
      slug: 'seasons',
      label: 'Episodes',
      meta: {
        title: 'Find the right cut of an episode',
        description:
          'Use a season, episode title, special and cut to place a soundtrack credit in context.',
      },
    },
    {
      slug: 'tracking',
      label: 'Rewatch',
      meta: {
        title: 'Revisit a scene in another cut',
        description:
          'Keep the episode and timestamp with a listening note so another viewer can check the scene.',
      },
    },
    {
      slug: 'discussion',
      label: 'Discussion',
      meta: {
        title: 'Discuss one scene without giving away the ending',
        description:
          'Start a conversation from an episode and time. Separate a theory about a song from a proposed correction to its credit.',
      },
    },
    {
      slug: 'ratings',
      label: 'Reviews',
      meta: {
        title: 'Review the episode you watched',
        description:
          'Compare reactions to a scene, a dub and a whole season. Check the question behind each score.',
      },
    },
    {
      slug: 'credits',
      label: 'Credits',
      meta: {
        title: 'Trace a recording from the screen credits',
        description:
          'Use the credited role, performer and episode version to distinguish a recording from the composition.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptations',
      meta: {
        title: 'Follow an anime back to its source',
        description:
          'Check which novel or manga the credits name, then find material the adaptation moved or left out.',
      },
    },
  ],
  strings: {
    common: {
      onward: 'Next',
      example: 'An example from the fictional series The Tide Ledger.',
    },
    landing: {
      closing: {
        headline: 'Start with a scene you remember.',
        body: 'The song title and the performers in the end credits can lead you to the recording, even without a video.',
      },
      hero: {
        headline: 'The song plays twice.',
        lede: 'Is it the same recording? Follow two scenes from a fictional anime through the REZICS catalogue in development.',
        photo: {
          src: 'hero',
          alt: 'A long rose-colored paper strip folded into twelve panels stands on warm white paper, with charcoal and muted violet sheets weighing down one end.',
        },
      },
      pages: {
        eyebrow: 'Explore the series',
        headline: 'Look closer at the episode.',
        lines: [
          { slug: 'seasons', line: 'Identify the cut you watched' },
          { slug: 'tracking', line: 'Return to the crossing' },
          { slug: 'discussion', line: 'Ask about a scene without giving away the ending' },
          { slug: 'ratings', line: 'Review the dub or the whole season' },
          { slug: 'credits', line: 'Follow the performer’s name' },
          { slug: 'adaptations', line: 'Find the chapter the screen version skipped' },
        ],
      },
      schedule: {
        eyebrow: 'Episode guide',
        headline: 'A special can shift the numbers.',
        body: 'A friend remembers episode eight. Your copy calls it episode nine. Compare the title and cut before you compare the clocks.',
        link: 'Identify the episode',
        photo: {
          src: 'weeks',
          alt: 'Narrow rose-colored paper strips form four rows like a weekly schedule. One strip is muted violet, with one space left empty.',
        },
      },
      next: { text: 'Start from the recording next time.', muted: 'It can lead another listener back to the harbour.' },
      spoilers: {
        eyebrow: 'Discussion',
        headline: 'Ask about the song without spoiling the scene.',
        body: 'Share the episode, cut and time. A listener can check the performer without learning who opens the letter.',
        link: 'Write a scene note',
        photo: {
          src: 'covered',
          alt: 'A rose-colored paper strip folded into several panels lies flat, with its later panels covered by a charcoal sheet with a slightly lifted corner.',
        },
      },
      parts: {
        eyebrow: 'The evidence',
        headline: 'A checklist for a scene note.',
        lead: 'Even without a video to play, a specific reference can help another listener identify the music.',
        notes: {
          identity: 'Check the episode title and the cut you watched.',
          schedule: 'Record when the song starts in this version.',
          credits: 'Distinguish composer, performer and recording.',
          relations: 'Look for the album and the exact track position.',
          progress: 'Keep a listening note for a second viewing.',
          ratings: 'A review of the dub can name the language and version.',
          discussion: 'Ask about the cue without giving away the ending.',
          wiki: 'Cite the booklet or end credits when you propose a change.',
        },
      },
      neighbours: {
        eyebrow: 'Beyond the episode',
        headline: 'The boat turns up again.',
        lead: 'The letter appears at a different point in print. In the game, the reader can leave it sealed.',
        tiles: [
          { to: 'books', label: 'Compare the serial and the paperback' },
          { to: 'manga', label: 'Read the chapter the season missed' },
          { to: 'visual-novels', label: 'Check a translated route' },
          { to: 'games', label: 'Compare the game editions' },
        ],
      },
    },
    seasons: {
      closing: {
        headline: 'Find the music in your cut.',
        body: 'Once you know the cut, look under Works and parts for the music it uses.',
      },
      head: {
        headline: 'An episode number can change.',
        lede: 'A special sits between two episodes in one release of The Tide Ledger. Another release puts it at the end. Start with the title.',
      },
      marks: {
        eyebrow: 'The episode',
        headline: 'Find “Crossing” in your copy.',
        rows: [
          { title: 'Series', body: 'Check the show and year. A remake can reuse the same title.' },
          { title: 'Season', body: 'Start with the season that takes place in the harbour.' },
          { title: 'Episode', body: 'Look for “Crossing” and the scene of a departing boat.' },
          { title: 'Special', body: 'Check whether the distributor counted the special as a regular episode.' },
          { title: 'Cut', body: 'Use the version you actually saw when you note the time.' },
        ],
      },
      zones: {
        eyebrow: 'Different cuts',
        headline: 'The clock starts with the cut.',
        body: [
          'One cut opens on a crowded quay. Another starts with a recap. An identical time can land in a different scene.',
          'For a friend watching the longer edit, describe the harbour bells as well as giving the timestamp.',
        ],
        photo: {
          src: 'weeks',
          alt: 'Narrow rose-colored paper strips form four rows like a weekly schedule. One strip is muted violet, with one space left empty.',
        },
      },
      known: {
        eyebrow: 'The source',
        headline: 'Check what the credit names.',
        rows: [
          {
            title: 'Music used',
            body: 'Look under Works and parts on the episode or scene.',
          },
          {
            title: 'Citations',
            body: 'Check the time and cut against the source for the credit.',
          },
          {
            title: 'Performance',
            body: 'A tune can recur in two different recordings. Look for a named take.',
          },
        ],
      },
      years: {
        eyebrow: 'An open question',
        headline: 'The episode is known. The player may still be a mystery.',
        lead: 'If the credits name only the composition, leave the performance open. Another listener may have the soundtrack booklet.',
      },
      next: 'Keep the scene easy to find on a rewatch.',
    },
    tracking: {
      closing: {
        headline: 'Take a second look at the credits.',
        body: 'A scene description, episode number and timestamp can help another listener identify the performance.',
      },
      head: {
        headline: 'Leave a note for your next viewing.',
        lede: '“Eight minutes in” helps only if you find the same episode and cut. Keep a few clues together when revisiting a scene.',
      },
      statuses: {
        eyebrow: 'Listening note',
        headline: 'Write down enough to find it again.',
        lead: 'A private note for a second viewing might look like this.',
        rows: [
          { title: 'Episode', body: 'Season one, “Crossing”.' },
          { title: 'Version', body: 'The broadcast edit, with no recap.' },
          { title: 'Time', body: '02:14, as the boat pulls away.' },
          { title: 'Sound', body: 'Piano over harbour bells. The next cue starts on the far shore.' },
          { title: 'Question', body: 'Does the second cue use the trio’s album recording?' },
        ],
      },
      seasons: {
        eyebrow: 'Watch order',
        headline: 'The order changes with the release.',
        tiles: [
          { title: 'Broadcast', body: '“Crossing” is episode eight.' },
          { title: 'Box set', body: 'The special comes first. Look under episode nine.' },
          { title: 'Special', body: 'A separate story set at the harbour.' },
        ],
      },
      rewatch: {
        eyebrow: 'Comparing cuts',
        headline: 'Look for the bells again.',
        lead: 'In the longer cut, start from the moment the boat leaves. Record the new time separately so both viewers can check your finding.',
      },
      lists: {
        text: 'A personal note helps you return.',
        muted: 'A scene reference helps someone else listen.',
      },
      next: 'Give a fellow viewer the clues you found.',
    },
    discussion: {
      closing: {
        headline: 'Give the next viewer a way to check.',
        body: 'A Post can carry the episode reference and invite another listener to reply.',
      },
      head: {
        headline: 'Ask about the piano.',
        lede: '“Which recording plays as the boat leaves?” gives other viewers a scene to check without telling them how the voyage ends.',
      },
      spoiler: {
        eyebrow: 'Spoilers',
        headline: 'Keep the ending out of the title.',
        body: 'Name the last episode your post discusses. Put later events behind a warning, especially if you compare the show with the book.',
        photo: {
          src: 'covered',
          alt: 'A rose-colored paper strip folded into several panels lies flat, with its later panels covered by a charcoal sheet with a slightly lifted corner.',
        },
      },
      position: {
        eyebrow: 'A scene reference',
        headline: 'Make the question easy to answer.',
        rows: [
          { title: 'Title and cut', body: 'Give the season, episode title and edit you watched.' },
          { title: 'Time and action', body: 'At 02:14 the boat leaves the quay. A short description helps viewers with another cut.' },
          { title: 'Evidence', body: 'Cite the credits or booklet. Say which details you still want to verify.' },
        ],
      },
      conversations: {
        eyebrow: 'Three conversations',
        headline: 'Choose where your question belongs.',
        lead: 'The same scene can prompt three different responses.',
        rows: [
          { title: 'Discussion', body: 'Ask why the melody returns as the boat approaches land.' },
          { title: 'Review', body: 'Describe how the silence before the cue changed the scene for you.' },
          { title: 'Wiki correction', body: 'If the booklet names another performer, cite that page in a proposal.' },
        ],
      },
      spaces: {
        eyebrow: 'A viewing club',
        headline: 'Give the group a place to talk.',
        lead: 'A group may want a public episode guide and a separate discussion for members.',
        tiles: [
          { title: 'Realm', body: 'Organize the club’s conversations and rules.' },
          { title: 'Zone', body: 'Publish an introduction and viewing order.' },
        ],
      },
      unseen: { text: 'Share the moment.', muted: 'Let the reader discover what follows.' },
      next: 'Explain why this episode stayed with you.',
    },
    ratings: {
      closing: {
        headline: 'Write about the scene on its own terms.',
        body: 'Explore how reviews and ratings work in REZICS.',
      },
      head: {
        headline: 'The season and the scene deserve different reviews.',
        lede: 'A viewer may love one performance and dislike the ending. Check what each person reviewed before comparing scores.',
      },
      anatomy: {
        eyebrow: 'A club example',
        headline: 'The scene that split the room.',
        rows: [
          { title: 'Question', body: 'How well does the music work in “Crossing”?' },
          { title: 'Scale', body: 'The club uses a scale from one to five.' },
          { title: 'Audience', body: 'These are the views of one club after watching the broadcast edit.' },
          { title: 'Responses', body: 'Some members loved the returning theme. Others missed the silence of the book.' },
          { title: 'Context', body: 'A score for the entire series would answer a wider question.' },
        ],
      },
      episodes: {
        text: 'The same scene',
        muted: 'can sound different in a dub.',
        note: 'Mention the audio language and version when you review a performance.',
      },
      targets: {
        eyebrow: 'Review focus',
        headline: 'Tell readers what you watched.',
        lead: 'One detail from the right version can help someone decide what to see.',
        rows: [
          { title: 'Story', body: 'The letter arrives earlier than in print.' },
          { title: 'Music', body: 'A single piano line returns on the far shore.' },
          { title: 'Translation', body: 'The subtitles hide a clue the original gives away.' },
          { title: 'Episode', body: 'The crossing fills one episode.' },
          { title: 'Cast', body: 'The captain’s voice changes in the dub.' },
        ],
      },
      lists: {
        eyebrow: 'Collections',
        headline: 'Give a friend a starting point.',
        lead: 'Arrange a short selection around the reason you recommend it. Include a note about the cut you chose.',
        tiles: ['First viewing', 'Piano scenes', 'Cast interviews', 'Book and screen'],
      },
      next: 'Check the names behind the performance.',
    },
    credits: {
      closing: {
        headline: 'Follow the recording to an album.',
        body: 'A track can move between releases of a soundtrack. Check its position on your copy.',
      },
      head: {
        headline: 'A tune can have several performers.',
        lede: 'The composer wrote “Low Tide”. The Quay Trio recorded it. Which take did the editor use in “Crossing”?',
      },
      record: {
        eyebrow: 'End credits',
        headline: 'Read the role beside each name.',
        rows: [
          { title: 'Composition', body: 'The music can be the same across different performances.' },
          { title: 'Recording', body: 'A named recording identifies the take the episode used.' },
          { title: 'Performer', body: 'Check the musicians credited on the recording.' },
          { title: 'Release', body: 'Follow the take to an album. The same recording may appear twice on the track list.' },
          { title: 'Evidence', body: 'Compare the episode credits with the booklet for your album edition.' },
        ],
      },
      voice: {
        eyebrow: 'Cast',
        headline: 'The captain has another voice.',
        body: 'For a spoken line, start with the character’s role in this episode. Check the audio language before following the actor to another work.',
        photo: {
          src: 'threads',
          alt: 'A rose-colored sheet has a row of small holes along one edge. Three cotton threads pass through them, each tied to a small blue, muted violet, or rose-colored sheet.',
        },
      },
      studio: {
        eyebrow: 'Another source',
        headline: 'Match the album in your hands.',
        lead: 'Check the label, catalogue number, date and format. A reissue can move the recording to another track.',
      },
      next: 'Follow the source credit into print.',
    },
    adaptations: {
      closing: {
        headline: 'Go back to the work the credits name.',
        body: 'You can follow an adaptation back to its source and find the other adaptations from there.',
      },
      head: {
        headline: 'Find the book behind the episode.',
        lede: 'The novel, manga and anime may all tell the same story. Check which one the screen credits actually name.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        headline: 'The letter arrives on another day.',
        body: 'This fictional anime draws on a novel. Its manga adaptation takes an extra chapter to follow the painter. The same scene can belong to different parts of each work.',
        photo: {
          src: 'sources',
          alt: 'A tall dark green sheet, a smaller charcoal sheet, and a wide rose-colored sheet are layered out of alignment, with a small blue sheet beside them.',
        },
      },
      family: {
        eyebrow: 'Related works',
        headline: 'One story branches at the harbour.',
        lead: 'A similar title is a clue. The source credit is the evidence.',
        tiles: [
          { kind: 'books', relation: 'Original story', name: 'Novel' },
          { kind: 'manga', relation: 'From the novel', name: 'Manga' },
          { kind: 'anime', relation: 'From the novel', name: 'Season one' },
          { kind: 'anime', relation: 'After season one', name: 'Season two' },
          { kind: 'books', relation: 'About the painter', name: 'Side story' },
          { kind: 'games', relation: 'From the anime', name: 'Adventure game' },
          { kind: 'visual-novels', relation: 'From the novel', name: 'Visual novel' },
          { kind: null, relation: 'Source unknown', name: 'Radio play' },
        ],
      },
      scoped: {
        eyebrow: 'Comparing scenes',
        headline: 'Watching the finale can leave a chapter unread.',
        lead: 'Make a note of the manga chapter about the painter. Skipping straight to the next event would miss the reason for the voyage.',
      },
      relations: {
        eyebrow: 'Relationships',
        headline: 'Read the link in both directions.',
        lead: 'Start from the novel to find adaptations. Start from the episode to check its source.',
        rows: [
          { title: 'Adaptation', body: 'The show draws on the novel.' },
          { title: 'Sequel', body: 'The second season continues the first.' },
          { title: 'Series', body: 'The harbour stories share an order.' },
          { title: 'Remake', body: 'A new production retells the voyage.' },
          { title: 'Spin-off', body: 'A supporting character takes the lead.' },
        ],
      },
      orders: {
        text: 'Release order tells you when.',
        muted: 'A reading guide tells you where to begin.',
        note: 'Explain why you put the painter’s story first when recommending a route to the club.',
      },
      next: 'Pick a route through the manga.',
    },
  },
};

export default site;
