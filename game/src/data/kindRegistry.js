// Registry of the 36 hand-painted difference kinds, ordered by category.
import gildedHourHand from '../kinds/gildedHourHand.js';
import moonPhase from '../kinds/moonPhase.js';
import cometTail from '../kinds/cometTail.js';
import starCount from '../kinds/starCount.js';
import sunburstRays from '../kinds/sunburstRays.js';
import eclipseRing from '../kinds/eclipseRing.js';
import enamelRose from '../kinds/enamelRose.js';
import ivyCurl from '../kinds/ivyCurl.js';
import poppyDrop from '../kinds/poppyDrop.js';
import cloverLeaf from '../kinds/cloverLeaf.js';
import thistleCrown from '../kinds/thistleCrown.js';
import fernFrond from '../kinds/fernFrond.js';
import scarabShell from '../kinds/scarabShell.js';
import owlEyes from '../kinds/owlEyes.js';
import koiFin from '../kinds/koiFin.js';
import beetleHorn from '../kinds/beetleHorn.js';
import serpentCoil from '../kinds/serpentCoil.js';
import craneFeather from '../kinds/craneFeather.js';
import gearTeeth from '../kinds/gearTeeth.js';
import pendulumBob from '../kinds/pendulumBob.js';
import keyholeShape from '../kinds/keyholeShape.js';
import springCoil from '../kinds/springCoil.js';
import escapementPawl from '../kinds/escapementPawl.js';
import balanceWheel from '../kinds/balanceWheel.js';
import crownJewel from '../kinds/crownJewel.js';
import anchorFluke from '../kinds/anchorFluke.js';
import compassNeedle from '../kinds/compassNeedle.js';
import bellClapper from '../kinds/bellClapper.js';
import hourglassSand from '../kinds/hourglassSand.js';
import sealRibbon from '../kinds/sealRibbon.js';
import candleFlame from '../kinds/candleFlame.js';
import potionBubble from '../kinds/potionBubble.js';
import eyeLocket from '../kinds/eyeLocket.js';
import dicePip from '../kinds/dicePip.js';
import featherQuill from '../kinds/featherQuill.js';
import teacupStar from '../kinds/teacupStar.js';

export const KINDS = [
  gildedHourHand, moonPhase, cometTail, starCount, sunburstRays, eclipseRing,
  enamelRose, ivyCurl, poppyDrop, cloverLeaf, thistleCrown, fernFrond,
  scarabShell, owlEyes, koiFin, beetleHorn, serpentCoil, craneFeather,
  gearTeeth, pendulumBob, keyholeShape, springCoil, escapementPawl, balanceWheel,
  crownJewel, anchorFluke, compassNeedle, bellClapper, hourglassSand, sealRibbon,
  candleFlame, potionBubble, eyeLocket, dicePip, featherQuill, teacupStar,
];

export const KIND_BY_ID = Object.fromEntries(KINDS.map((k) => [k.id, k]));
export const KIND_COUNT = KINDS.length;
export const CATEGORIES = ['Celestial', 'Botanical', 'Creature', 'Mechanism', 'Emblem', 'Curio'];
