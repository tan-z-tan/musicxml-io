// ============================================================
// Color
// ============================================================
/**
 * MusicXML `%color` attribute value.
 *
 * The spec defines it as an sRGB hex value with an optional leading alpha
 * channel: `#RRGGBB` or `#AARRGGBB` (e.g. `"#FF0000"`, `"#80FF0000"`).
 * The value is carried through parse/serialize verbatim, so any string a
 * producer wrote survives a round-trip.
 */
export type Color = string;

// ============================================================
// Score (ルート)
// ============================================================
export interface Score {
  _id: string;
  metadata: ScoreMetadata;
  partList: PartListEntry[];
  parts: Part[];
  defaults?: Defaults;
  credits?: Credit[];
  version?: string;
}

export interface ScoreMetadata {
  workTitle?: string;
  workNumber?: string;
  movementTitle?: string;
  movementNumber?: string;
  creators?: Creator[];
  rights?: string[];
  encoding?: Encoding;
  source?: string;
  miscellaneous?: MiscellaneousField[];
}

export interface Creator {
  type?: string;
  value: string;
}

export interface Encoding {
  software?: string[];
  encodingDate?: string;
  encoder?: string[];
  encodingDescription?: string;
  supports?: Support[];
}

export interface Support {
  element: string;
  type: 'yes' | 'no';
  attribute?: string;
  value?: string;
}

export interface MiscellaneousField {
  name: string;
  value: string;
}

export interface Defaults {
  scaling?: { millimeters: number; tenths: number };
  pageLayout?: PageLayout;
  systemLayout?: SystemLayout;
  staffLayout?: { number?: number; staffDistance?: number }[];
  appearance?: Record<string, unknown>;
  musicFont?: FontInfo;
  wordFont?: FontInfo;
  lyricFont?: LyricFontInfo[];
  lyricLanguage?: LyricLanguageInfo[];
}

export interface LyricFontInfo extends FontInfo {
  number?: number;
  name?: string;
}

export interface LyricLanguageInfo {
  number?: number;
  name?: string;
  xmlLang: string;
}

export interface PageLayout {
  pageHeight?: number;
  pageWidth?: number;
  pageMargins?: PageMargins[];
}

export interface PageMargins {
  type?: 'odd' | 'even' | 'both';
  leftMargin?: number;
  rightMargin?: number;
  topMargin?: number;
  bottomMargin?: number;
  // Original string values for roundtrip fidelity, written while they still
  // parse to the number beside them
  leftMarginRaw?: string;
  rightMarginRaw?: string;
  topMarginRaw?: string;
  bottomMarginRaw?: string;
}

export interface SystemLayout {
  systemMargins?: {
    leftMargin?: number;
    rightMargin?: number;
    // Original string values for roundtrip fidelity, written while they still
    // parse to the number beside them
    leftMarginRaw?: string;
    rightMarginRaw?: string;
  };
  systemDistance?: number;
  systemDistanceRaw?: string;
  topSystemDistance?: number;
  topSystemDistanceRaw?: string;
  systemDividers?: {
    leftDivider?: { printObject?: boolean; halign?: string; valign?: string };
    rightDivider?: { printObject?: boolean; halign?: string; valign?: string };
  };
}

export interface FontInfo {
  fontFamily?: string;
  fontSize?: string;
  fontStyle?: string;
  fontWeight?: string;
}

export interface Credit {
  _id: string;
  page?: number;
  creditType?: string[];
  creditWords?: CreditWords[];
  creditImage?: CreditImage;
}

export interface CreditImage {
  source: string;
  type: string;
  height?: number;
  width?: number;
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  halign?: string;
  valign?: string;
}

export interface CreditWords {
  text: string;
  defaultX?: number;
  defaultY?: number;
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  fontStyle?: string;
  justify?: string;
  halign?: string;
  valign?: string;
  letterSpacing?: string;
  xmlLang?: string;
  xmlSpace?: string;
  /** MusicXML `color` attribute on `<credit-words>`. */
  color?: Color;
}

// PartListEntry is either a PartInfo (score-part) or PartGroup
export type PartListEntry = PartInfo | PartGroup;

export interface PartInfo {
  _id: string;
  type: 'score-part';
  id: string;
  name?: string;
  namePrintObject?: boolean;
  /** MusicXML `color` attribute on `<part-name>`. */
  nameColor?: Color;
  partNameDisplay?: DisplayText[];
  abbreviation?: string;
  abbreviationPrintObject?: boolean;
  /** MusicXML `color` attribute on `<part-abbreviation>`. */
  abbreviationColor?: Color;
  partAbbreviationDisplay?: DisplayText[];
  scoreInstruments?: ScoreInstrument[];
  midiDevices?: MidiDevice[];
  midiInstruments?: MidiInstrument[];
  groups?: string[];
}

export interface DisplayText {
  text: string;
  fontFamily?: string;
  fontSize?: string;
  fontStyle?: string;
  fontWeight?: string;
  xmlSpace?: string;
  /**
   * Set when this entry is an `<accidental-text>` rather than a
   * `<display-text>`: the accidental name (`flat`, `sharp`, ...). `text` is
   * then empty. Entries keep document order, so "Clarinet in B" + `flat`
   * reads as "Clarinet in B♭".
   */
  accidentalText?: string;
  /** `smufl` on `<accidental-text>`: the glyph name, needed when the value is `other`. */
  accidentalSmufl?: string;
  /** MusicXML `color` attribute on `<display-text>`. */
  color?: Color;
}

export interface ScoreInstrument {
  id: string;
  name: string;
  abbreviation?: string;
  sound?: string;
  solo?: boolean;
  ensemble?: number;
}

export interface MidiDevice {
  id?: string;
  port?: number;
}

export interface MidiInstrument {
  id: string;
  channel?: number;
  name?: string;
  bank?: number;
  program?: number;
  unpitched?: number;
  volume?: number;
  pan?: number;
  elevation?: number;
}

export interface PartGroup {
  _id: string;
  type: 'part-group';
  groupType: 'start' | 'stop';
  number?: number;
  groupName?: string;
  /** MusicXML `color` attribute on `<group-name>`. */
  groupNameColor?: Color;
  groupNameDisplay?: DisplayText[];
  groupAbbreviation?: string;
  /** MusicXML `color` attribute on `<group-abbreviation>`. */
  groupAbbreviationColor?: Color;
  groupAbbreviationDisplay?: DisplayText[];
  groupSymbol?: 'none' | 'brace' | 'line' | 'bracket' | 'square';
  groupSymbolDefaultX?: number;
  /** MusicXML `color` attribute on `<group-symbol>`. */
  groupSymbolColor?: Color;
  groupBarline?: 'yes' | 'no' | 'Mensurstrich';
}

// ============================================================
// Part / Measure
// ============================================================
export interface Part {
  _id: string;
  id: string;
  measures: Measure[];
}

export interface Measure {
  _id: string;
  number: string; // MusicXML spec: token type (string), e.g., "1", "X1", "1a"
  width?: number;
  implicit?: boolean;
  attributes?: MeasureAttributes;
  entries: MeasureEntry[];
  barlines?: Barline[];
  print?: Print;
}

export interface Print {
  newSystem?: boolean;
  newPage?: boolean;
  blankPage?: number;
  pageNumber?: string;
  systemLayout?: SystemLayout;
  pageLayout?: PageLayout;
  staffLayouts?: { number?: number; staffDistance?: number }[];
  measureLayout?: { measureDistance?: number };
  measureNumbering?: MeasureNumbering;
  partNameDisplay?: DisplayText[];
  partAbbreviationDisplay?: DisplayText[];
}

export interface MeasureNumbering {
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  value: string;
  system?: 'only-top' | 'only-bottom' | 'all-system-parts' | 'none';
}

export interface MeasureAttributes {
  _id?: string;
  divisions?: number;
  time?: TimeSignature;
  times?: TimeSignature[]; // For multi-staff time signatures
  key?: KeySignature;
  keys?: KeySignature[]; // For multi-staff key signatures
  clef?: Clef[];
  staves?: number;
  instruments?: number;
  transpose?: Transpose;
  transposes?: Transpose[]; // For multi-staff transpose
  staffDetails?: StaffDetails[];
  measureStyle?: MeasureStyle[];
}

export interface StaffDetails {
  number?: number;
  staffType?: 'ossia' | 'cue' | 'editorial' | 'regular' | 'alternate';
  staffLines?: number;
  staffTuning?: StaffTuning[];
  capo?: number;
  staffSize?: number;
  staffSizeScaling?: number;
  showFrets?: 'numbers' | 'letters';
  printObject?: boolean;
  printSpacing?: boolean;
}

export interface StaffTuning {
  line: number;
  tuningStep: string;
  tuningOctave: number;
  tuningAlter?: number;
}

export interface MeasureStyle {
  number?: number;
  multipleRest?: number;
  measureRepeat?: { type: 'start' | 'stop'; slashes?: number };
  beatRepeat?: { type: 'start' | 'stop'; slashes?: number };
  slash?: { type: 'start' | 'stop'; useDots?: boolean; useStems?: boolean };
  /** MusicXML `color` attribute on `<measure-style>`. */
  color?: Color;
}

export interface TimeSignature {
  beats: string; // Can be a single number or for display purposes
  beatType: number;
  // For compound time signatures (e.g., 3/8+2/8+3/4)
  beatsList?: number[];
  beatsStrList?: string[]; // Original string values for roundtrip (e.g., ["3+2", "3"])
  beatTypeList?: number[];
  symbol?: 'common' | 'cut' | 'single-number' | 'note' | 'dotted-note' | 'normal';
  printObject?: boolean;
  senzaMisura?: boolean; // For unmeasured time
  /** MusicXML `color` attribute on `<time>`. */
  color?: Color;
}

export interface KeySignature {
  fifths: number;
  mode?: 'major' | 'minor' | 'dorian' | 'phrygian' | 'lydian' | 'mixolydian' | 'aeolian' | 'ionian' | 'locrian' | 'none';
  cancel?: number;
  cancelLocation?: 'left' | 'right' | 'before-barline';
  number?: number; // Staff number for multi-staff keys
  printObject?: boolean;
  /** MusicXML `color` attribute on `<key>`. */
  color?: Color;
  // Non-traditional key signatures
  keySteps?: string[];
  keyAlters?: number[];
  keyOctaves?: KeyOctave[];
}

export interface KeyOctave {
  number: number;
  octave: number;
  cancel?: boolean;
}

export interface Clef {
  sign: 'G' | 'F' | 'C' | 'percussion' | 'TAB';
  line?: number; // Optional for percussion/TAB clefs
  staff?: number;
  clefOctaveChange?: number;
  printObject?: boolean;
  afterBarline?: boolean;
  /** MusicXML `color` attribute on `<clef>`. */
  color?: Color;
}

export interface Transpose {
  diatonic: number;
  chromatic: number;
  octaveChange?: number;
}

export interface Barline {
  _id: string;
  location: 'left' | 'right' | 'middle';
  barStyle?: 'regular' | 'dotted' | 'dashed' | 'heavy' | 'light-light' | 'light-heavy' | 'heavy-light' | 'heavy-heavy' | 'tick' | 'short' | 'none';
  /**
   * MusicXML `color` attribute on `<bar-style>`. `<barline>` itself has no
   * color attribute, so this is only written when `barStyle` is set.
   */
  barStyleColor?: Color;
  repeat?: {
    direction: 'forward' | 'backward';
    times?: number;
    winged?: string;
  };
  ending?: {
    number: string;
    type: 'start' | 'stop' | 'discontinue';
    text?: string;
    defaultX?: number;
    defaultY?: number;
    relativeX?: number;
    relativeY?: number;
    endLength?: number;
    /** MusicXML `color` attribute on `<ending>`. */
    color?: Color;
  };
}

// ============================================================
// MeasureEntry (MusicXML順序を保持するフラット構造)
// ============================================================
export type MeasureEntry = NoteEntry | BackupEntry | ForwardEntry | DirectionEntry | HarmonyEntry | FiguredBassEntry | SoundEntry | AttributesEntry | GroupingEntry;

export interface AttributesEntry {
  _id: string;
  type: 'attributes';
  attributes: MeasureAttributes;
}

export interface NoteEntry {
  _id: string;
  type: 'note';
  pitch?: Pitch;
  rest?: RestInfo;
  unpitched?: { displayStep?: string; displayOctave?: number };
  duration: number;
  voice?: string; // Optional - some MusicXML files don't include voice (MusicXML spec: xs:string)
  staff?: number;
  chord?: boolean;
  cue?: boolean;
  instrument?: string; // instrument reference id
  dynamics?: number; // MIDI dynamics for playback
  printObject?: boolean;
  printSpacing?: boolean;
  printDot?: boolean;

  /**
   * MusicXML `color` attribute on `<note>`. Notation programs treat this as
   * the colour of the whole note (head, stem, flags, dots) unless a child
   * element overrides it.
   */
  color?: Color;

  // Layout attributes
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;

  // Note details
  noteType?: NoteType;
  noteTypeSize?: string;
  /** MusicXML `color` attribute on the `<type>` element. */
  noteTypeColor?: Color;
  dots?: number;
  /**
   * MusicXML `color` attribute on the `<dot>` elements. Dots are modelled as a
   * count rather than individually, so this is written to every dot; on parse
   * it takes the first dot's colour.
   */
  dotColor?: Color;
  accidental?: AccidentalInfo;
  stem?: StemInfo;
  notehead?: NoteheadInfo;
  noteheadText?: string;

  // Connections
  tie?: TieInfo;
  ties?: TieInfo[];
  beam?: BeamInfo[];

  // Notations
  notations?: Notation[];
  lyrics?: Lyric[];

  // Grace note
  grace?: {
    slash?: boolean;
    stealTimePrevious?: number;
    stealTimeFollowing?: number;
  };

  // Tuplet
  timeModification?: {
    actualNotes: number;
    normalNotes: number;
    normalType?: NoteType;
    normalDots?: number;
  };
}

export interface BackupEntry {
  _id: string;
  type: 'backup';
  duration: number;
}

export interface ForwardEntry {
  _id: string;
  type: 'forward';
  duration: number;
  voice?: string;
  staff?: number;
}

export interface DirectionSound {
  tempo?: number;
  dynamics?: number;
  midiInstrument?: {
    id: string;
    midiProgram?: number;
    midiChannel?: number;
    volume?: number;
    pan?: number;
  };
  damperPedal?: 'yes' | 'no';
  softPedal?: 'yes' | 'no';
  sostenutoPedal?: 'yes' | 'no';
}

export interface DirectionEntry {
  _id: string;
  type: 'direction';
  directionTypes: DirectionType[];
  placement?: 'above' | 'below';
  directive?: boolean;
  staff?: number;
  voice?: string;
  offset?: number;
  offsetSound?: boolean;
  sound?: DirectionSound;
  system?: 'only-top' | 'also-top' | 'none';
}

export interface Swing {
  straight?: boolean;
  first?: number;
  second?: number;
  swingType?: string;
}

export interface SoundEntry {
  _id: string;
  type: 'sound';
  tempo?: number;
  dynamics?: number;
  dacapo?: boolean;
  segno?: string;
  dalsegno?: string;
  coda?: string;
  tocoda?: string;
  fine?: boolean;
  forwardRepeat?: boolean;
  swing?: Swing;
  damperPedal?: boolean | 'yes' | 'no';
  softPedal?: boolean | 'yes' | 'no';
  sostenutoPedal?: boolean | 'yes' | 'no';
}

export interface GroupingEntry {
  _id: string;
  type: 'grouping';
  groupingType: 'start' | 'stop' | 'single';
  number?: string;
}

export interface HarmonyEntry {
  _id: string;
  type: 'harmony';
  root: { rootStep: string; rootAlter?: number };
  kind: string;
  kindText?: string;
  /** MusicXML `use-symbols` on `<kind>`: render with symbols (△, °, ø, −, +). */
  kindUseSymbols?: boolean;
  kindHalign?: string;
  bass?: { bassStep: string; bassAlter?: number; arrangement?: string };
  inversion?: number;
  degrees?: HarmonyDegree[];
  frame?: HarmonyFrame;
  staff?: number;
  placement?: 'above' | 'below';
  offset?: number;
  printFrame?: boolean;
  /** MusicXML `print-object` on `<harmony>`; `false` hides the chord symbol. */
  printObject?: boolean;
  // Positioning attributes
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  fontSize?: string;
  halign?: string;
  /** MusicXML `color` attribute on `<harmony>`. */
  color?: Color;
  /** MusicXML `color` attribute on the `<kind>` element. */
  kindColor?: Color;
}

export interface HarmonyDegree {
  degreeValue: number;
  degreeAlter?: number;
  degreeType: 'add' | 'alter' | 'subtract';
}

export interface HarmonyFrame {
  frameStrings?: number;
  frameFrets?: number;
  firstFret?: number;
  firstFretText?: string;
  firstFretLocation?: 'left' | 'right';
  frameNotes?: FrameNote[];
  /** MusicXML `color` attribute on `<frame>`. */
  color?: Color;
}

export interface FrameNote {
  string: number;
  fret: number;
  fingering?: string;
  barre?: 'start' | 'stop';
}

export interface FiguredBassEntry {
  _id: string;
  type: 'figured-bass';
  figures: Figure[];
  duration?: number;
  parentheses?: boolean;
  /** MusicXML `color` attribute on `<figured-bass>`. */
  color?: Color;
}

export interface Figure {
  figureNumber?: string;
  prefix?: string;
  suffix?: string;
  extend?: boolean | { type?: 'start' | 'stop' | 'continue'; color?: Color };
}

// ============================================================
// Pitch / Note詳細
// ============================================================
export interface Pitch {
  step: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
  octave: number;
  alter?: number;
}

export interface RestInfo {
  measure?: boolean;
  displayStep?: string;
  displayOctave?: number;
}

export type NoteType =
  | 'maxima' | 'long' | 'breve'
  | 'whole' | 'half' | 'quarter'
  | 'eighth' | '16th' | '32nd' | '64th' | '128th' | '256th' | '512th' | '1024th';

export type Accidental =
  | 'sharp' | 'natural' | 'flat'
  | 'double-sharp' | 'double-flat' | 'sharp-sharp' | 'flat-flat'
  | 'natural-sharp' | 'natural-flat'
  | 'quarter-flat' | 'quarter-sharp'
  | 'three-quarters-flat' | 'three-quarters-sharp'
  | 'sharp-down' | 'sharp-up' | 'natural-down' | 'natural-up'
  | 'flat-down' | 'flat-up' | 'double-sharp-down' | 'double-sharp-up'
  | 'flat-flat-down' | 'flat-flat-up' | 'arrow-down' | 'arrow-up'
  | 'triple-sharp' | 'triple-flat' | 'slash-quarter-sharp' | 'slash-sharp'
  | 'slash-flat' | 'double-slash-flat' | 'sharp-1' | 'sharp-2' | 'sharp-3' | 'sharp-5'
  | 'flat-1' | 'flat-2' | 'flat-3' | 'flat-4' | 'sori' | 'koron' | 'other';

export interface AccidentalInfo {
  value: Accidental;
  cautionary?: boolean;
  editorial?: boolean;
  parentheses?: boolean;
  bracket?: boolean;
  // Positioning attributes
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  /** MusicXML `color` attribute on `<accidental>`. */
  color?: Color;
  size?: string;
  fontSize?: string;
}

export interface NoteheadInfo {
  value: NoteheadValue;
  filled?: boolean;
  parentheses?: boolean;
  /** MusicXML `color` attribute on `<notehead>`. */
  color?: Color;
}

export interface StemInfo {
  value: 'up' | 'down' | 'none' | 'double';
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  /** Positive values lengthen a stem, regardless of its direction. */
  relativeY?: number;
  /** MusicXML `color` attribute on `<stem>`. */
  color?: Color;
}

export type NoteheadValue =
  | 'slash' | 'triangle' | 'diamond' | 'square' | 'cross' | 'x' | 'circle-x'
  | 'inverted triangle' | 'arrow down' | 'arrow up' | 'circled' | 'slashed'
  | 'back slashed' | 'normal' | 'cluster' | 'circle dot' | 'left triangle'
  | 'rectangle' | 'none' | 'do' | 're' | 'mi' | 'fa' | 'fa up' | 'so' | 'la' | 'ti' | 'other';

export interface TieInfo {
  type: 'start' | 'stop' | 'continue';
}

export interface BeamInfo {
  number: number;
  type: 'begin' | 'continue' | 'end' | 'forward hook' | 'backward hook';
  /** MusicXML <beam> fan attribute, used for feathered beams (羽根状連桁). */
  fan?: 'accel' | 'rit' | 'none';
  /** MusicXML `color` attribute on `<beam>`. */
  color?: Color;
}

// ============================================================
// Notation (装飾、アーティキュレーション)
// ============================================================
export type Notation =
  | ArticulationNotation
  | OrnamentNotation
  | TechnicalNotation
  | SlurNotation
  | TiedNotation
  | TupletNotation
  | DynamicsNotation
  | FermataNotation
  | ArpeggiateNotation
  | NonArpeggiateNotation
  | AccidentalMarkNotation
  | GlissandoNotation
  | SlideNotation
  | OtherNotation;

export interface BaseNotation {
  placement?: 'above' | 'below';
  /**
   * MusicXML `color` attribute on the notation's own element (`<slur>`,
   * `<staccato>`, `<trill-mark>`, `<fermata>`, ...).
   *
   * `<tuplet>` is the one notation without a `color` attribute in the
   * MusicXML schema, so a colour set on a tuplet notation is not serialized.
   */
  color?: Color;
  // For roundtrip: track which <notations> element this came from
  notationsIndex?: number;
  // For roundtrip: track which <articulations> element within <notations>
  articulationsIndex?: number;
}

export interface ArticulationNotation extends BaseNotation {
  type: 'articulation';
  articulation: ArticulationType;
  // For strong-accent: up/down
  strongAccentType?: 'up' | 'down';
  // Positioning
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
}

export type ArticulationType =
  | 'accent' | 'strong-accent' | 'staccato' | 'staccatissimo'
  | 'tenuto' | 'detached-legato' | 'marcato' | 'spiccato'
  | 'scoop' | 'plop' | 'doit' | 'falloff' | 'breath-mark'
  | 'caesura' | 'stress' | 'unstress' | 'soft-accent';

export interface AccidentalMarkInfo {
  value: Accidental;
  placement?: 'above' | 'below';
  /** MusicXML `color` attribute on `<accidental-mark>`. */
  color?: Color;
  // Positioning
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
}

export interface OrnamentNotation extends BaseNotation {
  type: 'ornament';
  ornament: OrnamentType;
  accidentalMark?: Accidental;
  accidentalMarks?: AccidentalMarkInfo[];
  // For wavy-line
  wavyLineType?: 'start' | 'stop' | 'continue';
  number?: number;
  // For tremolo
  tremoloMarks?: number;
  tremoloType?: 'start' | 'stop' | 'single' | 'unmeasured';
  /** `long="yes"` on `<mordent>` / `<inverted-mordent>`. */
  long?: boolean;
  /** `slash="yes"` on the turn family. */
  slash?: boolean;
  // Positioning
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
}

export type OrnamentType =
  | 'trill-mark' | 'mordent' | 'inverted-mordent' | 'turn' | 'inverted-turn'
  | 'delayed-turn' | 'delayed-inverted-turn' | 'vertical-turn' | 'inverted-vertical-turn'
  | 'shake' | 'wavy-line' | 'schleifer' | 'tremolo' | 'haydn' | 'other-ornament'
  | 'empty'; // Used to preserve empty <ornaments/> elements for roundtrip

export interface TechnicalNotation extends BaseNotation {
  type: 'technical';
  technical: TechnicalType;
  string?: number;
  fret?: number;
  fingering?: string;
  fingeringSubstitution?: boolean;
  fingeringAlternate?: boolean;
  text?: string; // For hammer-on, pull-off, tap, etc.
  bendAlter?: number;
  preBend?: boolean;
  release?: boolean;
  withBar?: boolean;
  // For harmonic
  harmonicNatural?: boolean;
  harmonicArtificial?: boolean;
  basePitch?: boolean;
  touchingPitch?: boolean;
  soundingPitch?: boolean;
  // For hammer-on, pull-off
  startStop?: 'start' | 'stop';
  number?: number;
  // For heel, toe
  substitution?: boolean;
  // Positioning
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  // Print style
  fontSize?: string;
}

export type TechnicalType =
  | 'up-bow' | 'down-bow' | 'harmonic' | 'open-string' | 'thumb-position'
  | 'fingering' | 'pluck' | 'double-tongue' | 'triple-tongue' | 'stopped'
  | 'snap-pizzicato' | 'fret' | 'string' | 'hammer-on' | 'pull-off' | 'bend'
  | 'tap' | 'heel' | 'toe' | 'fingernails' | 'hole' | 'arrow' | 'handbell'
  | 'brass-bend' | 'flip' | 'smear' | 'open' | 'half-muted' | 'harmon-mute'
  | 'golpe' | 'other-technical';

export interface SlurNotation extends BaseNotation {
  type: 'slur';
  slurType: 'start' | 'stop' | 'continue';
  number?: number;
  lineType?: 'solid' | 'dashed' | 'dotted' | 'wavy';
  orientation?: 'over' | 'under';
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  bezierX?: number;
  bezierY?: number;
  bezierX2?: number;
  bezierY2?: number;
  /** MusicXML `bezier-offset` — horizontal control-point offset, in divisions. */
  bezierOffset?: number;
  /** MusicXML `bezier-offset2` — horizontal offset of the second control point, in divisions. */
  bezierOffset2?: number;
}

export interface TiedNotation extends BaseNotation {
  type: 'tied';
  tiedType: 'start' | 'stop' | 'continue' | 'let-ring';
  number?: number;
  /** MusicXML `line-type` on `<tied>`. */
  lineType?: 'solid' | 'dashed' | 'dotted' | 'wavy';
  orientation?: 'over' | 'under';
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  bezierX?: number;
  bezierY?: number;
  bezierX2?: number;
  bezierY2?: number;
  /** MusicXML `bezier-offset` — horizontal control-point offset, in divisions. */
  bezierOffset?: number;
  /** MusicXML `bezier-offset2` — horizontal offset of the second control point, in divisions. */
  bezierOffset2?: number;
}

export interface TupletNotation extends BaseNotation {
  type: 'tuplet';
  tupletType: 'start' | 'stop';
  number?: number;
  bracket?: boolean;
  showNumber?: 'actual' | 'both' | 'none';
  showType?: 'actual' | 'both' | 'none';
  lineShape?: 'straight' | 'curved';
  // Positioning of the tuplet number / bracket
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  tupletActual?: { tupletNumber?: number; tupletType?: NoteType; tupletDots?: number };
  tupletNormal?: { tupletNumber?: number; tupletType?: NoteType; tupletDots?: number };
}

export interface DynamicsNotation extends BaseNotation {
  type: 'dynamics';
  dynamics: DynamicsValue[];
  otherDynamics?: string; // For <other-dynamics> element
}

export interface FermataNotation extends BaseNotation {
  type: 'fermata';
  shape?: 'normal' | 'angled' | 'square' | 'double-angled' | 'double-square' | 'double-dot' | 'half-curve' | 'curlew';
  fermataType?: 'upright' | 'inverted';
  // Positioning
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
}

export interface ArpeggiateNotation extends BaseNotation {
  type: 'arpeggiate';
  direction?: 'up' | 'down';
  number?: number;
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
}

export interface NonArpeggiateNotation extends BaseNotation {
  type: 'non-arpeggiate';
  nonArpeggiateType: 'top' | 'bottom';
  number?: number;
}

export interface AccidentalMarkNotation extends BaseNotation {
  type: 'accidental-mark';
  value: string;
  // Positioning
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
}

export interface GlissandoNotation extends BaseNotation {
  type: 'glissando';
  glissandoType: 'start' | 'stop';
  number?: number;
  lineType?: 'solid' | 'dashed' | 'dotted' | 'wavy';
  text?: string;
}

export interface SlideNotation extends BaseNotation {
  type: 'slide';
  slideType: 'start' | 'stop';
  number?: number;
  lineType?: 'solid' | 'dashed' | 'dotted' | 'wavy';
  text?: string;
}

export interface OtherNotation extends BaseNotation {
  type: 'other-notation';
  name: string;
  text?: string;
}

// ============================================================
// Direction (強弱、テンポ、etc)
// ============================================================
/**
 * `<image>` and `<swing>` are the only direction-types without a `color`
 * attribute in the MusicXML schema; every other member below accepts one.
 *
 * Every direction-type but `<swing>` and `<scordatura>` carries the `%position`
 * attribute group (`default-x`, `default-y`, `relative-x`, `relative-y`), so
 * those members expose it as `defaultX` / `defaultY` / `relativeX` /
 * `relativeY`. The values are the raw tenths the producer wrote — `default-*`
 * is the engraver's computed position and `relative-*` the user's offset from
 * it — and are carried through parse/serialize unchanged.
 *
 * `<swing>` and `<scordatura>` declare the same four keys as `undefined` so a
 * consumer can read `dirType.defaultX` off the union without narrowing first,
 * while the type still refuses a value on the two elements the schema gives no
 * position to.
 */
export type DirectionType =
  | { kind: 'dynamics'; _id?: string; value?: DynamicsValue; otherDynamics?: string; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; halign?: string; color?: Color }
  | { kind: 'wedge'; type: 'crescendo' | 'diminuendo' | 'stop'; spread?: number; niente?: boolean; lineType?: 'solid' | 'dashed' | 'dotted' | 'wavy'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'metronome'; _id?: string; beatUnit: NoteType; perMinute?: number | string; beatUnitDot?: boolean; beatUnit2?: NoteType; beatUnitDot2?: boolean; parentheses?: boolean; printObject?: boolean; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; fontFamily?: string; fontSize?: string; color?: Color }
  | { kind: 'words'; _id?: string; text: string; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; fontFamily?: string; fontSize?: string; fontStyle?: string; fontWeight?: string; xmlLang?: string; justify?: string; color?: Color; xmlSpace?: string; halign?: string; enclosure?: string; underline?: number; overline?: number; lineThrough?: number }
  | { kind: 'rehearsal'; text: string; enclosure?: string; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; fontSize?: string; fontWeight?: string; color?: Color }
  | { kind: 'segno'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'coda'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'pedal'; type: 'start' | 'stop' | 'change' | 'continue' | 'sostenuto' | 'discontinue' | 'resume'; line?: boolean; sign?: boolean; abbreviated?: boolean; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; halign?: string; color?: Color }
  | { kind: 'octave-shift'; type: 'up' | 'down' | 'stop'; size?: number; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'bracket'; type: 'start' | 'stop' | 'continue'; number?: number; lineEnd?: 'up' | 'down' | 'both' | 'arrow' | 'none'; lineType?: 'solid' | 'dashed' | 'dotted' | 'wavy'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'dashes'; type: 'start' | 'stop' | 'continue'; number?: number; dashLength?: number; spaceLength?: number; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'accordion-registration'; high?: boolean; middle?: number | string; middlePresent?: boolean; low?: boolean; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'swing'; straight?: boolean; first?: number; second?: number; swingType?: NoteType; defaultX?: undefined; defaultY?: undefined; relativeX?: undefined; relativeY?: undefined }
  | { kind: 'eyeglasses'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'damp'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'damp-all'; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'scordatura'; accords?: Accord[]; color?: Color; defaultX?: undefined; defaultY?: undefined; relativeX?: undefined; relativeY?: undefined }
  | { kind: 'harp-pedals'; pedalTunings?: PedalTuning[]; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; color?: Color }
  | { kind: 'image'; source?: string; type?: string; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number }
  | { kind: 'other-direction'; text: string; defaultX?: number; defaultY?: number; relativeX?: number; relativeY?: number; halign?: string; printObject?: boolean; color?: Color };

export interface Accord {
  string: number;
  tuningStep: string;
  tuningAlter?: number;
  tuningOctave: number;
}

export interface PedalTuning {
  pedalStep: string;
  pedalAlter: number;
}

export type DynamicsValue =
  | 'pppppp' | 'ppppp' | 'pppp' | 'ppp' | 'pp' | 'p'
  | 'mp' | 'mf'
  | 'f' | 'ff' | 'fff' | 'ffff' | 'fffff' | 'ffffff'
  | 'sf' | 'sfz' | 'sffz' | 'sfp' | 'sfpp' | 'fp' | 'rf' | 'rfz' | 'fz' | 'n' | 'pf';

// ============================================================
// Lyrics
// ============================================================
export interface LyricTextElement {
  text: string;
  syllabic?: 'single' | 'begin' | 'middle' | 'end';
  /** MusicXML `color` attribute on this `<text>` element. */
  color?: Color;
}

export interface Lyric {
  /**
   * Numeric reading of the MusicXML `number` attribute, set only when the
   * attribute is a plain integer.
   *
   * The spec types `number` as an NMTOKEN, not a number: Sibelius writes verse
   * ids like `"part1verse2"`. This is `undefined` for those, so read
   * {@link Lyric.numberText} for the value the producer actually wrote.
   */
  number?: number;
  /**
   * The MusicXML `number` attribute verbatim — `"1"`, `"part1verse2"`, ... —
   * so a non-numeric verse id survives a round-trip.
   *
   * Serialization prefers this over {@link Lyric.number} when both are set, so
   * clear it if you change `number` on a lyric that was parsed from a file.
   */
  numberText?: string;
  name?: string;
  syllabic?: 'single' | 'begin' | 'middle' | 'end';
  text: string;
  textElements?: LyricTextElement[]; // For multiple text/elision pairs
  elision?: boolean; // Simple flag for single elision
  extend?: boolean | { type?: 'start' | 'stop' | 'continue'; color?: Color };
  endLine?: boolean;
  endParagraph?: boolean;
  defaultX?: number;
  defaultY?: number;
  relativeX?: number;
  relativeY?: number;
  justify?: string;
  placement?: 'above' | 'below';
  /** MusicXML `print-object` on `<lyric>`; `false` hides the lyric. */
  printObject?: boolean;
  /** MusicXML `color` attribute on `<lyric>`. */
  color?: Color;
  /**
   * MusicXML `color` attribute on the `<text>` element. When a lyric holds
   * several text elements (elisions), each one's colour lives on
   * `textElements[i].color` and this is the first element's colour.
   */
  textColor?: Color;
}

// ============================================================
// Accessor Helper Types
// ============================================================
export interface VoiceGroup {
  staff: number;
  voice: string;
  notes: NoteEntry[];
}

export interface StaffGroup {
  staff: number;
  notes: NoteEntry[];
}

export interface NoteWithPosition extends NoteEntry {
  absolutePosition: number;
}

export interface Chord {
  position: number;
  duration: number;
  notes: NoteEntry[];
}

export interface NoteIteratorItem {
  part: Part;
  measure: Measure;
  note: NoteEntry;
  position: number;
}

// ============================================================
// Extended Query Types
// ============================================================

/**
 * Voice to Staff mapping for inferring staff when not explicitly specified
 */
export interface VoiceToStaffMap {
  get(voice: string): number | undefined;
  has(voice: string): boolean;
  entries(): IterableIterator<[string, number]>;
  size: number;
}

/**
 * Note with full context information
 */
export interface NoteWithContext {
  note: NoteEntry;
  part: Part;
  partIndex: number;
  measure: Measure;
  measureIndex: number;
  position: number;
}

/**
 * Entry with context (for iterateEntries)
 */
export interface EntryWithContext {
  entry: MeasureEntry;
  part: Part;
  partIndex: number;
  measure: Measure;
  measureIndex: number;
  position: number;
}

/**
 * Direction with context information
 */
export interface DirectionWithContext {
  direction: DirectionEntry;
  part: Part;
  partIndex: number;
  measure: Measure;
  measureIndex: number;
  position: number;
}

/**
 * Staff range (min and max staff numbers)
 */
export interface StaffRange {
  min: number;
  max: number;
}

/**
 * Options for position-based queries
 */
export interface PositionQueryOptions {
  staff?: number;
  voice?: string;
  includeChordNotes?: boolean;
}

/**
 * Vertical slice - all notes at a specific position across all parts
 */
export interface VerticalSlice {
  measureIndex: number;
  position: number;
  parts: Map<number, NoteEntry[]>;
}

/**
 * Voice line - continuous melodic line across measures
 */
export interface VoiceLine {
  partIndex: number;
  voice: string;
  staff?: number;
  notes: NoteWithContext[];
}

/**
 * Adjacent notes (previous and next)
 */
export interface AdjacentNotes {
  prev: NoteWithContext | null;
  next: NoteWithContext | null;
}

/**
 * Direction kind type for filtering
 */
export type DirectionKind = DirectionType['kind'];

/**
 * Dynamic marking with context
 */
export interface DynamicWithContext {
  dynamic?: DynamicsValue;
  otherDynamics?: string;
  direction: DirectionEntry;
  part: Part;
  partIndex: number;
  measure: Measure;
  measureIndex: number;
  position: number;
}

/**
 * Tempo marking with context
 */
export interface TempoWithContext {
  beatUnit: NoteType;
  perMinute?: number | string;
  beatUnitDot?: boolean;
  direction: DirectionEntry;
  partIndex: number;
  measureIndex: number;
  position: number;
}

/**
 * Pedal marking with context
 */
export interface PedalWithContext {
  pedalType: 'start' | 'stop' | 'change' | 'continue' | 'sostenuto' | 'discontinue' | 'resume';
  direction: DirectionEntry;
  partIndex: number;
  measureIndex: number;
  position: number;
}

/**
 * Wedge (crescendo/diminuendo) with context
 */
export interface WedgeWithContext {
  wedgeType: 'crescendo' | 'diminuendo' | 'stop';
  direction: DirectionEntry;
  partIndex: number;
  measureIndex: number;
  position: number;
}

/**
 * Octave shift with context
 */
export interface OctaveShiftWithContext {
  shiftType: 'up' | 'down' | 'stop';
  size?: number;
  direction: DirectionEntry;
  partIndex: number;
  measureIndex: number;
  position: number;
}

// ============================================================
// Phase 5: Groups and Spans Types
// ============================================================

/**
 * A group of tied notes (notes connected by ties)
 */
export interface TiedNoteGroup {
  notes: NoteWithContext[];
  /** Total duration of all tied notes */
  totalDuration: number;
}

/**
 * A slur span from start to stop
 */
export interface SlurSpan {
  number: number;
  startNote: NoteWithContext;
  endNote: NoteWithContext;
  /** Notes covered by the slur (including start and end) */
  notes: NoteWithContext[];
}

/**
 * A tuplet group
 */
export interface TupletGroup {
  number: number;
  notes: NoteWithContext[];
  /** Actual notes (numerator of time modification) */
  actualNotes: number;
  /** Normal notes (denominator of time modification) */
  normalNotes: number;
}

/**
 * A beam group (notes connected by beams)
 */
export interface BeamGroup {
  notes: NoteWithContext[];
  /** Beam level (1 for eighth notes, 2 for sixteenth, etc.) */
  beamLevel: number;
}

/**
 * Filter for finding notes with specific notations
 */
export type NotationType = Notation['type'];

// ============================================================
// Phase 6: Harmony and Lyrics Types
// ============================================================

/**
 * Harmony entry with context
 */
export interface HarmonyWithContext {
  harmony: HarmonyEntry;
  part: Part;
  partIndex: number;
  measure: Measure;
  measureIndex: number;
  position: number;
}

/**
 * Lyric entry with context
 */
export interface LyricWithContext {
  lyric: Lyric;
  note: NoteEntry;
  part: Part;
  partIndex: number;
  measure: Measure;
  measureIndex: number;
  position: number;
  verse: number;
}

/**
 * Assembled lyrics for a verse
 */
export interface AssembledLyrics {
  verse: number;
  text: string;
  syllables: { text: string; position: number; measureIndex: number }[];
}

// ============================================================
// Phase 7: Structure Types
// ============================================================

/**
 * Barline information with context
 */
export interface BarlineWithContext {
  barline: Barline;
  partIndex: number;
  measureIndex: number;
  measureNumber: string;
}

/**
 * Repeat structure information
 */
export interface RepeatInfo {
  type: 'forward' | 'backward';
  times?: number;
  measureIndex: number;
  measureNumber: string;
}

/**
 * Ending (volta bracket) information
 */
export interface EndingInfo {
  number: string;
  type: 'start' | 'stop' | 'discontinue';
  partIndex: number;
  measureIndex: number;
  measureNumber: string;
}

/**
 * Key change information
 */
export interface KeyChangeInfo {
  key: KeySignature;
  partIndex: number;
  measureIndex: number;
  measureNumber: string;
  position: number;
}

/**
 * Time signature change information
 */
export interface TimeChangeInfo {
  time: TimeSignature;
  partIndex: number;
  measureIndex: number;
  measureNumber: string;
}

/**
 * Clef change information
 */
export interface ClefChangeInfo {
  clef: Clef;
  staff: number;
  partIndex: number;
  measureIndex: number;
  measureNumber: string;
  position: number;
}

/**
 * All structural changes combined
 */
export interface StructuralChanges {
  keyChanges: KeyChangeInfo[];
  timeChanges: TimeChangeInfo[];
  clefChanges: ClefChangeInfo[];
}
