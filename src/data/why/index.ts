/**
 * "Why should I play this?" for every move of yours in the lessons that has no comment in its line, one file per
 * opening. Keyed like MOTIVATIONS (moves from the start, the text explains the last one) and matched by position.
 */
import caroKann from './caro-kann';
import catalan from './catalan';
import dutch from './dutch';
import english from './english';
import french from './french';
import grunfeld from './grunfeld';
import italian from './italian';
import kia from './kia';
import kingsGambit from './kings-gambit';
import kingsIndian from './kings-indian';
import london from './london';
import modern from './modern';
import nimzoIndian from './nimzo-indian';
import openGames from './open-games';
import pirc from './pirc';
import qgd from './qgd';
import queensGambit from './queens-gambit';
import ruyLopez from './ruy-lopez';
import scandinavian from './scandinavian';
import scotch from './scotch';
import sicilian from './sicilian';
import slav from './slav';
import smithMorra from './smith-morra';
import vienna from './vienna';
import vsDutch from './vs-dutch';
import vsEnglish from './vs-english';
import vsEnglund from './vs-englund';
import vsFlank from './vs-flank';
import vsIndian from './vs-indian';
import vsModern from './vs-modern';
import vsOldBenoni from './vs-old-benoni';
import vsQueensPawn from './vs-queens-pawn';

export const WHY: Record<string, string> = Object.assign({}, caroKann, catalan, dutch, english, french, grunfeld, italian, kia, kingsGambit, kingsIndian, london, modern, nimzoIndian, openGames, pirc, qgd, queensGambit, ruyLopez, scandinavian, scotch, sicilian, slav, smithMorra, vienna, vsDutch, vsEnglish, vsEnglund, vsFlank, vsIndian, vsModern, vsOldBenoni, vsQueensPawn);
