/**
 * Durindal Manifesto storyboard.
 * Shot data transcribed from the boarded 90-second MOSAIC film.
 * Supers, picture, and sound are used verbatim on the case study.
 */

export type DurindalBoardShot = {
  shot: number;
  file: string;
  timecode_in: string;
  timecode_out: string;
  frame_time: string;
  picture: string;
  super: string;
  sound: string;
  dropped: boolean;
  note: string;
};

export const DURINDAL_STORYBOARD: DurindalBoardShot[] = [
  {
    shot: 1,
    file: 'durindal-board-01.webp',
    timecode_in: '00:00.00',
    timecode_out: '00:04.46',
    frame_time: '00:03.00',
    picture: 'PIC: Night skyline seen through a rain-streaked, gridded window.',
    super: 'Everyone left a record.\nGRID 42T / REV 1.2 / 06-19-20:18Z',
    sound: 'MUSIC: Synth drone fades in. SFX: Rain texture.',
    dropped: false,
    note: "Slug corrected from the prior list, which had 'BRIEF 437 / REV 1.2 / 06-19-20:00Z'. Frame reads 'GRID 42T / REV 1.2 / 06-19-20:18Z'. Clean. Dissolves out around 4.5s.",
  },
  {
    shot: 2,
    file: 'durindal-board-02.webp',
    timecode_in: '00:05.00',
    timecode_out: '00:08.46',
    frame_time: '00:06.50',
    picture: 'PIC: Slow diagonal pan across the stacked edges of archived documents.',
    super: 'Every opinion. Every reaction.\nARCHIVE / 2011–2024 / PUBLIC RECORD',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: 'Page edges are straight on this frame; the mid-pan warp noted earlier is not visible here. Slug uses an en dash in 2011–2024.',
  },
  {
    shot: 3,
    file: 'durindal-board-03.webp',
    timecode_in: '00:09.00',
    timecode_out: '00:13.00',
    frame_time: '00:11.50',
    picture: 'PIC: Blurred figures pass a revolving door in a dark lobby.',
    super: 'Every decision, made in the open.',
    sound: 'MUSIC: Low synth drone. SFX: Low hum.',
    dropped: false,
    note: 'Figures on the left are motion-blurred silhouettes throughout the shot. This is the least smeared frame with the super fully on; the blur reads as intentional motion blur rather than a broken limb.',
  },
  {
    shot: 4,
    file: 'durindal-board-04.webp',
    timecode_in: '00:13.00',
    timecode_out: '00:16.63',
    frame_time: '00:14.50',
    picture: 'PIC: A figure in a dark coat walks away down a corridor, document in hand.',
    super: 'And still — before the meeting that matters —',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: 'Clean. Em dashes as on screen. Hard cut in at 13.00; dissolves out around 16.6s.',
  },
  {
    shot: 5,
    file: 'durindal-board-05.webp',
    timecode_in: '00:17.00',
    timecode_out: '00:21.00',
    frame_time: '00:20.25',
    picture: 'PIC: Dark desk, a closed file, and a pen beside a small on-file readout.',
    super:
      'you know a name. A title. A face.\nNAME ·········· ON FILE\nTITLE ·········· ON FILE\nFACE ·········· ON FILE\nDECISIONS ····· —',
    sound: 'MUSIC: Low synth drone. SFX: UI ticks as the readout fills.',
    dropped: false,
    note: 'Chosen late in the shot, where the pen is thrown out of focus and the full readout (including FACE ON FILE and DECISIONS) is on. Earlier frames show a sharper pen but only NAME and TITLE. Super is lowercase as on screen.',
  },
  {
    shot: 6,
    file: 'durindal-board-06.webp',
    timecode_in: '00:21.00',
    timecode_out: '00:26.00',
    frame_time: '00:24.50',
    picture: 'PIC: A man in a suit sits at a desk, seen from behind, looking out at the city.',
    super: 'Static profiles tell you who they are.\nNot how they decide.',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: "The two lines never share a frame. 'Static profiles tell you who they are.' is up about 21.5–23.3s; this frame shows the second line, 'Not how they decide.' Clean.",
  },
  {
    shot: 7,
    file: 'durindal-board-07.webp',
    timecode_in: '00:26.00',
    timecode_out: '00:29.88',
    frame_time: '00:28.00',
    picture: 'PIC: Profile silhouette of a man against the night city.',
    super: 'A face is not a person.',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: 'Clean.',
  },
  {
    shot: 8,
    file: 'durindal-board-08.webp',
    timecode_in: '00:30.00',
    timecode_out: '00:35.00',
    frame_time: '00:33.00',
    picture: 'PIC: Typography. Behavioral statements resolve into columns of claims, sources, and confidence scores.',
    super: 'Behavior is.',
    sound: 'MUSIC: Low synth drone. SFX: UI clicks as rows settle.',
    dropped: false,
    note: "Clean. Highlighted row: 'Escalates in writing, concedes in person' / SRC 17 · interview, in person / CONF 0.74. Two rows show 'CONF —'.",
  },
  {
    shot: 9,
    file: 'durindal-board-09.webp',
    timecode_in: '00:35.00',
    timecode_out: '00:38.92',
    frame_time: '00:37.75',
    picture: 'PIC: Hands open a document on a desk as source callouts and a signal-density trace appear.',
    super: 'MOSAIC reads what someone has actually done —\nin the open, and in the room —',
    sound: 'MUSIC: Low synth drone. SFX: Paper, UI clicks.',
    dropped: false,
    note: "The two super lines are sequential; this frame shows the second, 'in the open, and in the room —', when the UI callouts are fullest. Hands are dark and a little soft but not visibly morphing. Paper text is fine gray lines, not readable gibberish.",
  },
  {
    shot: 10,
    file: 'durindal-board-10.webp',
    timecode_in: '00:39.00',
    timecode_out: '00:43.00',
    frame_time: '00:41.00',
    picture: 'PIC: A 3D network of nodes labeled SUBJ-01 through SUBJ-07.',
    super: "and tells you what they're likely to do next.",
    sound: 'MUSIC: Low synth drone. SFX: Low hum.',
    dropped: false,
    note: 'Clean.',
  },
  {
    shot: 11,
    file: 'durindal-board-11.webp',
    timecode_in: '00:43.00',
    timecode_out: '00:47.00',
    frame_time: '00:45.00',
    picture: 'PIC: A man at a screen, seen from behind, holding a printed page.',
    super: 'Every claim carries its evidence.',
    sound: 'MUSIC: Low synth drone. SFX: UI clicks.',
    dropped: false,
    note: "Screen header: 'SUBJ-04 / BEHAVIORAL BRIEFING / REV 1.2'. Callout reads 'BRIEFING · SUBJ-04' / '16 CLAIMS · 23 SOURC', with SOURCES cut off on screen. Hand holding the page looks plausible.",
  },
  {
    shot: 12,
    file: 'durindal-board-12.webp',
    timecode_in: '00:47.00',
    timecode_out: '00:51.00',
    frame_time: '00:49.75',
    picture: 'PIC: Typography. One claim broken out to its sources, with a large confidence score of 0.74.',
    super: 'Every call carries its confidence.',
    sound: 'MUSIC: Low synth drone. SFX: UI click.',
    dropped: false,
    note: "Clean. On-screen: 'SUBJ-04 / CLAIM 06 / REV 1.2', 'Escalates in writing, concedes in person', CONF 0.74, and SRC 17 · interview, in person / SRC 04 · 2021 deposition / SRC 11 · board letter.",
  },
  {
    shot: 13,
    file: 'durindal-board-13.webp',
    timecode_in: '00:51.00',
    timecode_out: '00:55.00',
    frame_time: '00:53.50',
    picture: 'PIC: Wide over-the-shoulder of a man at a desk, with prior calls tagged on the stacks of paper.',
    super: 'Specific enough to be proven wrong.',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: "All three labels are on by this frame: 'CALL 01 · CONFIRMED', 'CALL 02 · MISSED', 'CALL 05 · OPEN'. Clean.",
  },
  {
    shot: 14,
    file: 'durindal-board-14.webp',
    timecode_in: '00:55.00',
    timecode_out: '01:00.00',
    frame_time: '00:57.50',
    picture: 'PIC: A printed spreadsheet lies in a narrow sliver of light.',
    super: 'When the signal is thin, it is left unscored.',
    sound: 'MUSIC: Drone drops to near silence.',
    dropped: false,
    note: "Small readout lower left: 'CONF — · UNSCORED' / 'signal insufficient'. Spreadsheet print is dense and unreadable, not prominent gibberish.",
  },
  {
    shot: 15,
    file: 'durindal-board-15.webp',
    timecode_in: '01:00.00',
    timecode_out: '01:04.00',
    frame_time: '01:02.00',
    picture: 'PIC: A man walks away toward a revolving door in a lit lobby.',
    super: 'Dozens of hours, in minutes.',
    sound: 'MUSIC: Drone returns.',
    dropped: false,
    note: "Hands at his sides are motion-blurred from walking, which is expected. Small lower-right slug: 'BRIEFING · SUBJ-04' / 'ELAPSED 00:02:10'.",
  },
  {
    shot: 16,
    file: 'durindal-board-16.webp',
    timecode_in: '01:04.00',
    timecode_out: '01:07.88',
    frame_time: '01:06.50',
    picture: 'PIC: Two hands slide a black folder across a desk.',
    super: 'Before the capital moves.',
    sound: 'MUSIC: Low synth drone. SFX: Folder slides.',
    dropped: false,
    note: "Kept, least-bad frame. Left hand reads normally. Right hand is a closed grip on the folder edge; fingers are partly hidden and soft, similar across the shot, but not clearly mangled at board size. UI: 'BEHAVIORAL BRIEFING · SUBJ-04' / 'READ 06-19 · BEFORE COMMIT'.",
  },
  {
    shot: 17,
    file: 'durindal-board-17.webp',
    timecode_in: '01:08.00',
    timecode_out: '01:12.25',
    frame_time: '01:10.50',
    picture: 'PIC: Typography. Domain and source labels scatter across black before collapsing toward the logo.',
    super: 'One audited logic.\nTwo operating domains.',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: 'Both super lines are on. Scattered labels overlap by design (THREAT ASSESSMENT, CRIMINAL NETWORKS, ADVERSARY ANALYSIS, LAW ENFORCEMENT, REGULATED FINANCE, ENTERPRISE, M&A DILIGENCE SUPPORT, NEGOTIATION, NATSEC). Collapse begins around 72s.',
  },
  {
    shot: 18,
    file: 'durindal-board-18.webp',
    timecode_in: '01:12.50',
    timecode_out: '01:24.00',
    frame_time: '01:20.50',
    picture: 'PIC: The MOSAIC mark and wordmark lock up on black.',
    super: 'MOSAIC\nBehavior, Synthesized.',
    sound: 'MUSIC: Low synth drone.',
    dropped: false,
    note: 'Mark, wordmark, and tagline are all fully on from about 79.5s through 83.5s. Clean.',
  },
  {
    shot: 19,
    file: 'durindal-board-19.webp',
    timecode_in: '01:24.00',
    timecode_out: '01:30.05',
    frame_time: '01:27.50',
    picture: 'PIC: Empty boardroom end card.',
    super: 'DURINDAL\nAdapt or Die.\nDURINDAL.COM',
    sound: 'MUSIC: Drone fades out.',
    dropped: false,
    note: 'All three lines are on. DURINDAL.COM is small and faint but legible. Clean.',
  },
];

export const DURINDAL_BOARD_SHOTS = DURINDAL_STORYBOARD.filter((shot) => !shot.dropped);

export function formatBoardClock(timecode: string): string {
  const [minutes, rest] = timecode.split(':');
  const seconds = rest.split('.')[0] ?? '00';
  return `${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
}

export function pictureDescription(picture: string): string {
  return picture.replace(/^PIC:\s*/i, '');
}

export function boardShotLabel(shot: DurindalBoardShot): string {
  const n = String(shot.shot).padStart(2, '0');
  return `SHOT ${n} / ${formatBoardClock(shot.timecode_in)}-${formatBoardClock(shot.timecode_out)}`;
}
