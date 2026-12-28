import type { MiniSite } from '../schema';
import type { GamesStrings } from './games';

const strings: GamesStrings = {
  closingBody: 'These tools are in development. Explore how the contents and installation requirements vary by release.',
  pictures: {
    hero: 'On warm white paper, a large blue sheet fans out into smaller pieces of blue, purple, and teal.',
    store: 'A light blue strip passes through a slit in blue paper, with its lower half curled gently upward.',
    library: 'A shallow tray folded from blue paper has narrow slots across its surface. Blue, light blue, rose, and green paper stand in the slots, with the last one empty.',
    guides: 'A long blue strip of paper folds several times. The first three folds are open, and the rest are stacked beneath a white sheet.',
    creators: 'A sheet of blue paper is folded into a small standing pavilion beside one purple and one light blue sheet.',
  },
  example: {
    langNames: { zh: 'Traditional Chinese', ja: 'Japanese', en: 'English' },
    platforms: { pc: 'PC', console: 'Console', handheld: 'Handheld', mobile: 'Mobile' },
    editions: { std: 'Standard', deluxe: 'Deluxe', complete: 'Complete' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: 'Asia edition', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: 'Japan edition', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: 'Announced' },
    ],
  },

  landing: {
    hero: {
      headline: 'Find the right release.',
      lede: 'The game has a Chinese translation. Does your handheld edition include it? Try the example from The Tide Ledger.',
    },
    releases: {
      label: 'A fictional adventure',
      headline: 'One game, several answers.',
      lead: 'Choose a language and platform. The highlighted editions list both together. Switch to English on the same handheld to see where the translation stops.',
      items: [
        { id: 'handheld-asia', title: 'Handheld', body: 'The Asia edition includes Traditional Chinese and Japanese. The Japan edition lists only Japanese.' },
        { id: 'pc-std', title: 'PC', body: 'Both Standard and Deluxe include English, Japanese and Traditional Chinese.' },
        { id: 'console-complete', title: 'Console', body: 'The Complete edition adds Traditional Chinese to the languages in Standard.' },
        { id: 'mobile-std', title: 'Mobile', body: 'The announcement gives no language details. A match on PC tells us nothing about this version.' },
      ],
      caption: 'Compare the four platforms',
      link: 'Try the release table',
    },
    versions: {
      text: 'A language pack has a version of its own.',
      more: 'Check which game version it needs.',
    },
    store: {
      label: 'Add-ons',
      headline: 'The lighthouse chapter comes separately.',
      lead: 'The console bundle includes the extra chapter. The PC edition lists it as an add-on. Check the base game and required version before you choose a package.',
      link: 'Read the bundle contents',
    },
    pages: {
      label: 'Playing and contributing',
      headline: 'From the first installation to a review.',
      lines: {
        releases: 'Check the release details',
        store: 'Match a package to the base game',
        library: 'Find your saves in Launcher',
        reviews: 'Name the version you played',
        guides: 'Write a hint for a single scene',
        creators: 'Credit the artist behind a sprite',
      },
    },
    connections: {
      label: 'Across the index',
      headline: 'Recognise a scene from another work.',
      lead: 'The boat in this fictional game first appeared in a novel. Follow the music, artwork or story to see where it changed.',
      tiles: [
        { to: 'visual-novels', line: 'Find a translation for the PC edition' },
        { to: 'books', line: 'Choose a path in a Gamebook' },
        { to: 'anime', line: 'Trace the piano recording' },
        { to: 'manga', line: 'Read the missing chapter' },
        { to: 'software', line: 'Check a tool’s requirements' },
      ],
    },
    closing: 'Choose a release, then check the add-ons.',
  },

  releases: {
    hero: {
      headline: 'Check your platform and language together.',
      lead: 'The title on the box can travel further than the translation inside. Compare the editions of this fictional game.',
    },
    filter: {
      label: 'Release table',
      headline: 'Try a different platform.',
      lead: 'On handheld, the Asia edition lists Traditional Chinese. Switch to console and look for the Complete edition.',
      groups: { lang: 'Text language', platform: 'Platform' },
      clear: 'Clear filters',
      none: 'No release listed',
      result: 'Matching releases · {count}',
      resultNone: 'No release lists both selections.',
      corner: 'Edition',
      caption: 'The Tide Ledger · Example releases and text languages',
    },
    states: {
      label: 'Evidence',
      headline: 'Read the date in context.',
      lead: 'The source for a planned release may say little about what players can get now.',
      items: [
        { title: 'Announcement', body: 'Identify the game and platform the publisher named.' },
        { title: 'Schedule', body: 'Keep the proposed date with the announcement.' },
        { title: 'Release', body: 'Check which edition players actually received.' },
        { title: 'Delay', body: 'Look for a later date from the same publisher.' },
        { title: 'Delisting', body: 'A store may remove a listing while a player still has a copy.' },
      ],
    },
    languages: {
      label: 'Languages',
      headline: 'Look beyond the translated title.',
      lead: 'Can you read the menus, hear the dialogue or follow the subtitles? Check the language of each part you need.',
      items: [
        { title: 'Included text', body: 'Look at the release for your platform and region.' },
        { title: 'Separate patch', body: 'Check the source edition, translator and story coverage.' },
        { title: 'Later update', body: 'Confirm which version added the language before relying on it.' },
      ],
    },
    bundles: {
      label: 'Contents',
      headline: 'Look inside the Complete edition.',
      lead: 'In this example the bundle includes the base game, an expansion and a soundtrack. A remake and a mod have separate requirements.',
      tiles: [
        { title: 'Complete', body: 'One console bundle' },
        { title: 'Base game', body: 'The harbour story' },
        { title: 'Expansion', body: 'A new chapter at the lighthouse' },
        { title: 'Soundtrack', body: 'The trio’s recording' },
        { title: 'Remake', body: 'A separate retelling' },
        { title: 'Mod', body: 'Requires the original PC edition' },
      ],
      caption: 'Example contents for The Tide Ledger. Check the listing for your edition.',
    },
    requirements: {
      label: 'Compatibility',
      headline: 'Check the version behind the evidence.',
      lead: 'A publisher’s specifications and a player’s experience answer different questions.',
      tiles: [
        { title: 'Publisher', body: 'Target platform and requirements' },
        { title: 'Player report', body: 'Hardware, settings and version tested' },
        { title: 'Unknown', body: 'No evidence for this setup' },
      ],
    },
    offers: {
      text: 'The same title',
      more: 'can require a different installation.',
      note: 'Check the package requirements against the version you have before choosing a mod.',
    },
    closing: 'Follow one release from the catalogue to your device.',
  },

  store: {
    hero: {
      headline: 'Find the extra chapter.',
      lead: 'The lighthouse appears in the console bundle. Your PC copy stops at the harbour. Check what a separate expansion needs.',
    },
    checkout: {
      label: 'Bundle contents',
      headline: 'Check what comes with the game.',
      lead: 'Start with Contents on the release for your platform. The name of the bundle is only a clue.',
      items: [
        { title: 'Base game', body: 'Look for the original story in the list.' },
        { title: 'Expansion', body: 'Check whether the extra chapter runs on its own.' },
        { title: 'Platform', body: 'Confirm the package is for your device.' },
        { title: 'Region', body: 'Check the release distributed where you got your copy.' },
        { title: 'Language', body: 'Look for the language of the extra chapter as well as the main story.' },
        { title: 'Game version', body: 'Compare the required version with the installation you use.' },
        { title: 'Other packages', body: 'Check for a missing runtime or a second add-on.' },
        { title: 'Source', body: 'Look for a reference to the publisher’s release notes.' },
      ],
    },
    purchase: {
      label: 'An example',
      headline: 'Follow a language pack to its requirements.',
      lead: 'The pack and the game have different version numbers. Check them together.',
      steps: [
        { title: 'Game', body: 'The Tide Ledger' },
        { title: 'Edition', body: 'PC Standard' },
        { title: 'Add-on', body: 'Lighthouse' },
        { title: 'Pack', body: 'Version 3.1' },
        { title: 'Needs', body: 'Game 1.0' },
        { title: 'Check', body: 'Installed version' },
      ],
    },
    keep: {
      label: 'Language packs',
      headline: 'Find a translation sold separately.',
      lead: 'In the games guide, Releases shows the languages listed for each edition. A separate translation may be missing from those results.',
      more: 'Use Show all languages with your platform selected. Open the release and check Patches, language packs and other packages.',
    },
    privacy: {
      text: 'A purchase can sit in Library',
      more: 'before the game reaches this computer.',
      note: 'A record of where you bought a copy helps you find it again. The store still controls the download.',
    },
    refuses: {
      label: 'Four possible results',
      headline: 'Decide what you still need.',
      items: [
        { title: 'Included', body: 'The bundle lists the chapter and the language you want.' },
        { title: 'Separate', body: 'The chapter needs a package for your edition.' },
        { title: 'Different version', body: 'The pack names an older game release. Check the author’s compatibility notes.' },
        { title: 'Unconfirmed', body: 'The listing omits the required version. Look for another source.' },
      ],
    },
    closing: 'Check the base game before choosing a package.',
  },

  library: {
    hero: {
      headline: 'One title, two installations.',
      lead: 'You keep a translated version and the original on the same PC. Which installation has the save from last Sunday?',
    },
    status: {
      label: 'Find the right record',
      headline: 'Start with the question you need to answer.',
      items: [
        { title: 'Which release', body: 'The catalogue identifies the platform and version.' },
        { title: 'Which copy', body: 'Library keeps a personal record of the edition and where you got it.' },
        { title: 'Which installation', body: 'Launcher keeps the program, working folder and save locations for each local copy.' },
        { title: 'Which route', body: 'A visual novel’s reading journal belongs to one installation.' },
        { title: 'How long', body: 'Footprints can keep a platform total alongside individual sessions.' },
      ],
    },
    slots: {
      label: 'A player’s notes',
      headline: 'Give each copy a place.',
      lead: 'The same adventure can live on a cartridge and in two different folders on a PC.',
      columns: ['Copy', 'Release', 'Last visit'],
      rows: [
        { slot: 'Cartridge', release: 'Handheld, Asia', state: 'Finished the crossing' },
        { slot: 'Original', release: 'PC, version 1.0', state: 'Arrived at the quay' },
        { slot: 'Translated', release: 'PC, version 1.2', state: 'Reached the lighthouse' },
      ],
      caption: 'A fictional player’s notes. A purchase record alone tells us nothing about the last scene.',
    },
    together: {
      label: 'A collection',
      headline: 'Keep the rest of the story in view.',
      lead: 'A reading group might read the novel, watch the episode and play the adaptation. Each medium gives the group a different place to meet.',
      tiles: [
        { to: 'games', name: 'Games', at: 'Lighthouse chapter' },
        { to: 'books', name: 'Novels', at: 'The letter' },
        { to: 'anime', name: 'Anime', at: 'Episode 8' },
        { to: 'manga', name: 'Manga', at: 'Chapter 11' },
        { to: 'visual-novels', name: 'Visual novels', at: 'The painter’s route' },
      ],
      caption: 'Suggested stops through The Tide Ledger.',
    },
    playtime: {
      label: 'Time played',
      headline: 'Check for overlapping records.',
      lead: 'A platform says you played for 90 hours. Your laptop also recorded Sunday’s session. The platform may already include it.',
      items: [
        { title: 'Platform total', body: 'Keep the total with its source.' },
        { title: 'Local run', body: 'Note the installation and time on this device.' },
        { title: 'Missing start time', body: 'Use a day or duration when that is all you remember.' },
        { title: 'Shared computer', body: 'Select only your own completed runs before sending them to Footprints.' },
      ],
      note: 'A time record alone cannot tell you whether the story is finished.',
    },
    takeout: {
      text: 'Moving a game',
      more: 'can leave the saves behind.',
      note: 'Launcher is in development for Windows x64. Its guide explains how to check an installation’s folders after a move.',
    },
    closing: 'Find the installation with your last save.',
  },

  reviews: {
    hero: {
      headline: 'Say which version you played.',
      lead: 'Your review describes a save problem. An update fixed it a week later. The version number lets both accounts stand.',
    },
    versions: {
      label: 'A release history',
      headline: 'A fix changes the recommendation.',
      lead: 'Compare what players tried before you assume their reports disagree.',
      tiles: [
        { title: '1.0', body: 'A save fails at the quay' },
        { title: '1.1', body: 'The patch fixes that save' },
        { title: '1.2', body: 'Adds a chapter' },
        { title: '2.0', body: 'Changes the map' },
        { title: 'Complete', body: 'Includes the expansion' },
      ],
      caption: 'A fictional release history for The Tide Ledger.',
    },
    who: {
      label: 'Audience',
      headline: 'Read the question behind a rating.',
      lead: 'One group may care about translation quality. Another may be judging the entire adventure.',
      items: [
        { title: 'Subject', body: 'Check which release or work the reviewer chose.' },
        { title: 'Group', body: 'Look for the audience behind the score.' },
        { title: 'Evidence', body: 'Read the accompanying review to understand the judgement.' },
      ],
    },
    targets: {
      label: 'Focus',
      headline: 'Give another player a useful detail.',
      lead: 'Choose the part of the experience you want to describe.',
      tiles: [
        { title: 'Story', body: 'The choice at the quay' },
        { title: 'Translation', body: 'The wording of the letter' },
        { title: 'Production', body: 'The piano and harbour bells' },
        { title: 'Release', body: 'The save fix on PC' },
        { title: 'Performance', body: 'The captain’s voice in the dub' },
      ],
    },
    rules: {
      label: 'Writing a review',
      headline: 'Make a recommendation someone can check.',
      items: [
        { title: 'State the setup', body: 'Give the platform and version you tried.' },
        { title: 'Name the add-ons', body: 'An expansion may explain why you saw another ending.' },
        { title: 'Mark spoilers', body: 'Give a warning before discussing the final choice.' },
        { title: 'Date the observation', body: 'A later update may change what the next player encounters.' },
      ],
    },
    talk: {
      text: 'A review describes your experience.',
      more: 'A correction needs a source.',
      note: 'Use the Wiki to propose a change to the listed requirements. Give the source for the corrected version.',
    },
    closing: 'Give your review the right audience.',
  },

  guides: {
    hero: {
      headline: 'One hint for one version.',
      lead: 'The boat is missing from the quay. Before you give away the solution, check the chapter and the player’s edition.',
    },
    fog: {
      label: 'A first hint',
      headline: 'Leave the answer for later.',
      lead: 'Tell the player which way to look. Put the full solution in a separate section with a clear warning.',
    },
    guides: {
      label: 'Versions',
      headline: 'The expanded map moves the landing.',
      lead: 'A guide for version 1.0 sends players east. In version 2.0 a footbridge opens to the west.',
      more: 'Give each version its own directions and say whether you used the lighthouse expansion.',
    },
    rules: {
      label: 'Wiki',
      headline: 'Turn a player’s observation into a correction.',
      items: [
        { title: 'Find the edition', body: 'Identify the PC version and add-ons involved.' },
        { title: 'Look for a source', body: 'Find the map in the release notes.' },
        { title: 'Check the entry', body: 'Compare the existing location with that source.' },
        { title: 'Propose a change', body: 'Include the version and point to the relevant map.' },
        { title: 'Review the result', body: 'Follow the proposal in History and respond to other evidence.' },
      ],
    },
    adaptations: {
      label: 'Other versions',
      headline: 'Follow the boat across adaptations.',
      lead: 'The original novel describes a letter. The game lets you leave it sealed. Trace each scene to the work that tells it.',
      chain: [
        { to: 'books', name: 'Novel', line: 'The letter reaches the harbour' },
        { to: 'manga', name: 'Manga', line: 'The painter travels inland', rel: 'From the novel' },
        { to: 'anime', name: 'Anime', line: 'A piano plays on the quay', rel: 'From the novel' },
        { to: 'visual-novels', name: 'Visual novel', line: 'The letter opens a route', rel: 'From the novel' },
        { to: 'games', name: 'Game', line: 'The boat leaves at dawn', rel: 'From the anime' },
      ],
      note: 'A suggested order can differ from publication order. Explain the order you chose.',
      caption: 'An example across the fictional works of The Tide Ledger.',
    },
    zone: {
      text: 'A club can compare routes',
      more: 'and share a guide with newcomers.',
      note: 'Use a Realm for the discussion. A Zone can introduce the guide and its reading order.',
    },
    closing: 'Cite the version behind a correction.',
  },

  creators: {
    hero: {
      headline: 'Credit the artist behind the sprite.',
      lead: 'The lighthouse keeper appears on a title screen and in a game. Start with the artwork, then check which version the game uses.',
    },
    rights: {
      label: 'Creative assets',
      headline: 'Follow the picture to its source.',
      items: [
        { title: 'Artwork', body: 'Identify the original illustration or sprite sheet.' },
        { title: 'Creator', body: 'Keep the credited name and role with the work.' },
        { title: 'Version', body: 'Check the file format and size used in this release.' },
        { title: 'Terms', body: 'Look for the cited terms on the exact file you want to use.' },
      ],
    },
    ledger: {
      label: 'A sprite sheet',
      headline: 'Check the grid against the file.',
      rows: [
        { label: 'The lighthouse keeper' },
        { label: '128 × 64 px', op: 'Sheet' },
        { label: '4 × 2', op: 'Grid' },
        { label: '32 × 32 px', op: 'Cell' },
        { label: '8 cells', op: 'Total', total: true },
        { label: '6 frames in the walking loop' },
      ],
      note: 'A sheet with eight cells can contain a six-frame animation. Two cells may hold poses for another scene.',
      reserve: 'A larger revision with the same grid can use a different cell size.',
      caption: 'Example artwork from The Tide Ledger.',
    },
    name: {
      label: 'Credits',
      headline: 'Follow a name across several works.',
      lead: 'The same artist might draw a cover and design a character for the adaptation. Each credit should describe the role they took.',
      tiles: [
        { to: 'games', name: 'Game', role: 'Sprite artist' },
        { to: 'books', name: 'Novel', role: 'Cover artist' },
        { name: 'Soundtrack', role: 'Sleeve illustrator' },
        { to: 'anime', name: 'Anime', role: 'Character designer' },
      ],
      caption: 'Possible credits for a single artist.',
    },
    home: {
      label: 'Versions',
      headline: 'Leave a useful reference for the next artist.',
      lead: 'Give the artwork a title, name its creator and link the version used in the game.',
      more: 'If a later release changes the grid, record the new dimensions with that version and keep the earlier source.',
    },
    rules: {
      text: 'A preview helps identify the artwork.',
      more: 'The file has its own terms.',
      note: 'Check the source for the file itself. A gallery preview can carry different terms.',
    },
    closing: 'Compare the art with the file you have.',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: 'Games',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Games by release and platform',
        description:
          'Try the release table for a fictional adventure game. Match a language and platform, then check the contents of that edition.',
      },
    },
    {
      slug: 'releases',
      label: 'Releases',
      meta: {
        title: 'Choose the game release you can play',
        description:
          'Check region, platform, language and included chapters on a single release before looking for a patch.',
      },
    },
    {
      slug: 'store',
      label: 'Add-ons',
      meta: {
        title: 'Check the contents of a game bundle',
        description:
          'See what comes with the base game, whether an expansion needs another package and which version a language pack requires.',
      },
    },
    {
      slug: 'library',
      label: 'Library',
      meta: {
        title: 'Find the right copy of a game',
        description:
          'Distinguish a purchase in Library from the local installations, saves and mods in Launcher.',
      },
    },
    {
      slug: 'reviews',
      label: 'Reviews',
      meta: {
        title: 'Review the version you played',
        description:
          'Give another player the platform and version behind your review so they can check whether a change affects them.',
      },
    },
    {
      slug: 'guides',
      label: 'Guides',
      meta: {
        title: 'Write a guide for a specific game version',
        description:
          'Identify the scene, release and optional content before giving a hint or proposing a correction.',
      },
    },
    {
      slug: 'creators',
      label: 'Creators',
      meta: {
        title: 'Credit the art in a game',
        description:
          'Trace a sprite from a scene to its creator, file version and source.',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
