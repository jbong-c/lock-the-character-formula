// lock-the-character-formula — make.fun entry by jbong-c
//
// Prints "Lock the Character, Lock the Look": a six-step formula for keeping
// an animated character's face, outfit, palette and voice identical across
// every shot of an AI-generated video. The whole method fits in the FORMULA
// constant below (997 characters): build a character sheet with verbatim
// identity anchors, vary only action/place/camera in each prompt, chain
// shots end-frame to start-frame, lock one cloned voice profile, QC every
// shot at 100%, and fix drift by raising the face-reference weight.
//
// Run with Node 22:  node --experimental-strip-types main.ts
// No dependencies — Node standard library only (in fact, no imports at all).

const FORMULA: string = "1 SHEET: front/side/back+6 expressions. Anchors copied verbatim every shot: face/eyes/brow/nose/mouth, eye+hair color, hairline, skin, proportions, outfit+3 palette hex, 1 prop = CHAR_ID.\n2 PROMPT: \"[CHAR_ID]+[one action]+[lens,angle,framing]+[place,time,light]+[style] --neg different face,new hair,outfit change,extra fingers,text\". Vary action/place/camera only.\n3 CONTINUITY: same seed family; face-ref .7-.9, style .4 or LoRA; lock wardrobe/prop/palette; medium shots hold likeness; end-frame N = start-frame N+1; 2-3s micro-actions, no cut mid-move.\n4 SOUND: one cloned voice profile (age,pitch,pace,accent); all lines together; lip-sync after picture lock; ambience -18dB, music -24dB under dialogue.\n5 QC: approve storyboard first; check eyes/mouth/hairline/hands/colors at 100%, redo only failing shot; upscale last, 24/30fps, low sharpening, -14 LUFS.\n6 FIX: drift->raise face weight, shorten/widen. Voice shift->same profile+seed. Flicker->fewer movers, temporal denoise, cut on motion.";

console.log(FORMULA);
