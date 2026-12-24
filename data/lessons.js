const LESSON_TEXT = {};
const LESSONS = [
 {
  "id": "l1-p1",
  "shots": 12,
  "level": 1,
  "number": 1,
  "title": "The Everyday Hero",
  "tagline": "Make one ordinary object look like a movie star, using only light, angles and framing.",
  "time": "About 2 hours",
  "pdf": "guides/L1-P1_Everyday-Hero_Guide.pdf",
  "skills": [
   {
    "id": "light",
    "name": "Seeing light direction",
    "redo": "Shots 1 to 4"
   },
   {
    "id": "framing",
    "name": "Framing and the rule of thirds",
    "redo": "Shots 5 to 8"
   },
   {
    "id": "height",
    "name": "Camera height",
    "redo": "Shots 9 and 10"
   },
   {
    "id": "lines",
    "name": "Leading lines",
    "redo": "Shot 11"
   },
   {
    "id": "edits",
    "name": "Crop, brightness and warmth",
    "redo": "the three edits on a new photo"
   }
  ],
  "niches": [
   "Product",
   "Food and restaurant",
   "Brand",
   "Automotive"
  ],
  "habit": "Name every export the same way: date, project, subject, shot number.",
  "terms": [
   {
    "t": "Composition",
    "d": "Where you place things inside the rectangle of your photo. Like arranging furniture: same furniture, very different feel."
   },
   {
    "t": "Exposure",
    "d": "How bright or dark the photo turns out. Like filling a glass with water: too little is dark, overflowing is washed-out white."
   },
   {
    "t": "Focal length",
    "d": "How zoomed in the lens is, in millimetres. A small number sees wide, a big number sees far, like binoculars."
   },
   {
    "t": "Rule of thirds",
    "d": "Split the frame into nine boxes and put your subject where the lines cross. Those crossings are called power points."
   },
   {
    "t": "Front light",
    "d": "Light from behind you, falling straight on the subject. Clear and bright, but it hides texture."
   },
   {
    "t": "Side light",
    "d": "Light from the left or right. Half light, half shadow, which shows shape and texture."
   },
   {
    "t": "Back light",
    "d": "Light from behind the subject. It gives a glowing edge, and the subject may go dark."
   },
   {
    "t": "Reflector",
    "d": "Anything pale that bounces light into the shadows. A sheet of white paper counts."
   },
   {
    "t": "Negative space",
    "d": "Empty area around your subject. Breathing room, like a pause in music."
   },
   {
    "t": "Leading lines",
    "d": "Roads, fences and edges that walk the viewer's eye to your subject."
   },
   {
    "t": "Flat-lay",
    "d": "Objects arranged on a surface and shot from straight above."
   },
   {
    "t": "Culling",
    "d": "Choosing your best few photos out of many, like picking the ripest apples from a basket."
   },
   {
    "t": "Golden hour",
    "d": "The hour after sunrise or before sunset, when sunlight is low, soft and orange."
   }
  ],
  "quiz": [
   {
    "id": "texture",
    "q": "You want to show the stitching on a leather seat. Where should the window be?",
    "right": "Off to one side of the seat",
    "wrong": [
     "Directly behind you",
     "Behind the seat, facing you"
    ],
    "why": "Side light skims across the surface, so every bump and stitch throws a small shadow. Front light fills those shadows in and hides them."
   },
   {
    "id": "rescue",
    "q": "Your side-lit photo looks great, but the dark side is too dark. What is the quickest free fix?",
    "right": "Hold white paper just out of frame on the dark side",
    "wrong": [
     "Pop up the flash",
     "Move the subject to the center of the frame"
    ],
    "why": "White paper bounces window light back into the shadow. Flash would flatten the side light you worked for."
   },
   {
    "id": "facing",
    "q": "A toy car faces right. Which spot usually gives the liveliest photo?",
    "right": "On a left-hand power point, with space in front of it",
    "wrong": [
     "On a right-hand power point, nose near the edge",
     "Exactly in the middle"
    ],
    "why": "Space ahead gives the car somewhere to go. Nose against the edge feels like it is leaving the photo."
   },
   {
    "id": "huge",
    "q": "How do you make a Hot Wheels car look like a full-size one?",
    "right": "Rest the camera on the table, level with its wheels",
    "wrong": [
     "Stand up and shoot straight down",
     "Shoot from normal standing height and zoom in"
    ],
    "why": "Looking from a low, worm's-eye position is how we see real cars. Looking down tells the viewer it is small."
   },
   {
    "id": "banner",
    "q": "A shop wants a photo with room for the words \"Summer Sale\". Which idea from this project helps most?",
    "right": "Negative space",
    "wrong": [
     "Filling the frame",
     "Back light"
    ],
    "why": "Plain, empty area gives a designer somewhere to put text. That is why banner photos often look so open."
   },
   {
    "id": "lines",
    "q": "You found a great fence line. Where does your subject go?",
    "right": "Where the line ends or meets another line",
    "wrong": [
     "As far from the line as possible",
     "In front of the line's middle, hiding it"
    ],
    "why": "The eye travels along a line and lands at its end. Put your subject at the landing spot."
   },
   {
    "id": "zoom",
    "q": "You walk 30 steps back and zoom to 300mm. What happens to the background?",
    "right": "It looks closer and softer",
    "wrong": [
     "It looks farther away and sharper",
     "Nothing changes"
    ],
    "why": "Standing far back and zooming in makes near and far things look stacked together. Car ads use this a lot."
   },
   {
    "id": "order",
    "q": "You are editing your Top 3. Which order did the project use?",
    "right": "Crop, then brightness, then warmth",
    "wrong": [
     "Warmth, then brightness, then crop",
     "Brightness, then warmth, then crop"
    ],
    "why": "Cropping first removes things you no longer need to judge. Then you brighten and set the mood for what is left."
   }
  ],
  "keep": 3,
  "editTask": "I have edited my Top 3"
 },
 {
  "id": "l1-p2",
  "shots": 12,
  "level": 1,
  "number": 2,
  "title": "The Golden Chase",
  "tagline": "Take one outdoor spot, watch the light change it completely, and build photos with real depth.",
  "time": "About 2.5 hours",
  "pdf": "guides/L1-P2_Golden-Chase_Guide.pdf",
  "keep": 3,
  "editTask": "I have edited Shots 1, 2 and 3 and two other favorites",
  "skills": [
   {
    "id": "timing",
    "name": "Timing the light",
    "redo": "Shots 1 to 3"
   },
   {
    "id": "depth",
    "name": "Building depth",
    "redo": "Shots 4 and 7"
   },
   {
    "id": "horizon",
    "name": "Placing the horizon",
    "redo": "Shots 5 and 6"
   },
   {
    "id": "nudge",
    "name": "Exposure compensation",
    "redo": "Shots 9 and 10"
   }
  ],
  "niches": [
   "Landscape and prints",
   "Travel",
   "Real estate",
   "Weddings",
   "Portraits",
   "Automotive"
  ],
  "habit": "Back up 3-2-1: three copies, two kinds of storage, one away from home.",
  "terms": [
   {
    "t": "Blue hour",
    "d": "The 20 to 30 minutes or so after sunset or before sunrise, when the sky glows deep blue."
   },
   {
    "t": "Exposure compensation",
    "d": "A plus or minus control that makes your next photos brighter or darker than the camera would choose. Like telling the toaster one notch lighter."
   },
   {
    "t": "Silhouette",
    "d": "A dark shape against a bright background, with no detail inside. A shadow puppet on a wall."
   },
   {
    "t": "Depth sandwich",
    "d": "Something near, something in the middle and something far, so a flat photo feels deep."
   },
   {
    "t": "White balance",
    "d": "How the camera decides what counts as white. Set it to Daylight at sunset so the gold stays gold."
   },
   {
    "t": "Triptych",
    "d": "A set of three pictures shown side by side."
   }
  ],
  "quiz": [
   {
    "id": "arrive",
    "q": "Sunset is at 5:00 pm. You want both golden hour and blue hour. What is the plan?",
    "right": "Arrive around 3:45 and stay until about 5:30",
    "wrong": [
     "Arrive at 5:00 and leave at 5:15",
     "Arrive at noon and leave at 4:00"
    ],
    "why": "Golden hour comes before sunset and blue hour comes after it. Arriving 75 minutes early leaves time to find your spots."
   },
   {
    "id": "wb",
    "q": "Your golden photos keep coming out plain and white. Which setting is the likely cause?",
    "right": "White balance on Auto",
    "wrong": [
     "Quality on Large / Fine",
     "Grid lines switched on"
    ],
    "why": "Auto white balance may treat golden light as a mistake and correct it. Daylight, the sun icon, keeps the warmth."
   },
   {
    "id": "silhouette",
    "q": "You want a tree to be a pure black shape against the sunset. What do you do?",
    "right": "Set exposure compensation to minus 1 or minus 2",
    "wrong": [
     "Set exposure compensation to plus 2",
     "Use the flash on the tree"
    ],
    "why": "Going darker removes the detail inside the shape while the bright sky keeps its color."
   },
   {
    "id": "snow",
    "q": "The camera tries to make every scene medium-bright. So what happens to a field of fresh snow?",
    "right": "It comes out gray, so nudge toward plus",
    "wrong": [
     "It comes out too white, so nudge toward minus",
     "It comes out perfect"
    ],
    "why": "The camera sees all that white and darkens it to medium. Telling it one notch brighter brings the snow back."
   },
   {
    "id": "sky",
    "q": "The sky is dull and gray, but the path in front of you has great shadows. Where does the horizon go?",
    "right": "On the upper grid line",
    "wrong": [
     "On the lower grid line",
     "Exactly in the middle"
    ],
    "why": "A high horizon gives most of the frame to the ground, which is the star here."
   },
   {
    "id": "flat",
    "q": "Your mountain view looks flat in photos. What helps most?",
    "right": "Crouch so flowers or rocks fill the bottom of the frame",
    "wrong": [
     "Zoom in on the sky",
     "Stand on a chair to remove the foreground"
    ],
    "why": "Our brains read depth when things overlap at different distances. The near layer is the one people usually forget."
   },
   {
    "id": "puddle",
    "q": "How do you get a big reflection from a small puddle?",
    "right": "Put the camera almost on the ground",
    "wrong": [
     "Shoot from standing height",
     "Back away and zoom in"
    ],
    "why": "The lower the camera, the more of the scene the water reflects toward you."
   },
   {
    "id": "sun",
    "q": "The sun is still up and in your frame, and the 75-300mm is on the camera. What is the rule?",
    "right": "Never look at it through the viewfinder",
    "wrong": [
     "Look only for a second or two",
     "It is safe as long as you zoom out"
    ],
    "why": "The lens concentrates sunlight like a magnifying glass and can injure your eye. Hide the sun behind something or wait until it has set."
   }
  ]
 },
 {
  "id": "l1-p3",
  "shots": 12,
  "level": 1,
  "number": 3,
  "title": "The Car Reveal",
  "tagline": "Shoot one parked car like it's launch day, and finish with a matching set that tells its story.",
  "time": "About 2.5 hours",
  "pdf": "guides/L1-P3_Car-Reveal_Guide.pdf",
  "keep": 6,
  "editTask": "I have edited one photo and matched the rest of my set to it",
  "skills": [
   {
    "id": "perspective",
    "name": "Perspective: where you stand",
    "redo": "Shots 1 and 2"
   },
   {
    "id": "background",
    "name": "Clean backgrounds",
    "redo": "Shots 4 to 6"
   },
   {
    "id": "story",
    "name": "Telling a story in a set",
    "redo": "Shots 7 to 12"
   },
   {
    "id": "match",
    "name": "Matching edits",
    "redo": "the copy and paste step on three photos"
   }
  ],
  "niches": [
   "Automotive",
   "Real estate",
   "Weddings",
   "Events",
   "Brand"
  ],
  "habit": "Shoot from a written shot list, agreed before the shoot.",
  "terms": [
   {
    "t": "Three-quarter view",
    "d": "Standing off a corner so you see the end and the side together. Like a portrait with the shoulders turned slightly."
   },
   {
    "t": "Perspective distortion",
    "d": "Close things look oversized when you stand very near with a wide lens. Your nose in a phone selfie held too close."
   },
   {
    "t": "Establishing shot",
    "d": "A wide photo that shows where the story happens, like the first view of the city in a movie."
   },
   {
    "t": "Consistency",
    "d": "Photos in a set share the same brightness, color and feel. A band wearing matching jackets."
   },
   {
    "t": "Master edit",
    "d": "The one photo you edit fully first, then copy the look from."
   }
  ],
  "quiz": [
   {
    "id": "stretch",
    "q": "Your car photo has a huge front bumper and a tiny back end. The owner wants it to look elegant. What do you change?",
    "right": "Walk well back and zoom in",
    "wrong": [
     "Stay put and zoom in",
     "Step closer and zoom out"
    ],
    "why": "Where you stand sets the shape. Zooming from the same spot only crops in on the same stretched look."
   },
   {
    "id": "pole",
    "q": "A lamp post seems to grow out of the roof. What is the fastest fix?",
    "right": "Take a step to the side or crouch",
    "wrong": [
     "Open Lightroom and erase it later",
     "Zoom in a little"
    ],
    "why": "Moving two steps shifts the background behind the car for free, and it saves you editing time."
   },
   {
    "id": "wheels",
    "q": "You are at a front corner. Which way should the front of the tires point?",
    "right": "Away from the camera",
    "wrong": [
     "Toward the camera",
     "It makes no difference"
    ],
    "why": "Steering the tires away turns the rims to face you. Toward the camera, you mostly see black rubber."
   },
   {
    "id": "blob",
    "q": "There is a bright blob reflected in the door. What do you try first?",
    "right": "Move until it slides off the panel",
    "wrong": [
     "Use the flash to overpower it",
     "Set exposure compensation to plus 2"
    ],
    "why": "Paint is a mirror, and light bounces off it like a pool ball. Change your angle and the reflection moves."
   },
   {
    "id": "sizes",
    "q": "You have five wide photos of the whole car. What does the set need most?",
    "right": "Some medium shots and close details",
    "wrong": [
     "Two more wide photos from other angles",
     "The same photos in black and white"
    ],
    "why": "A story needs three sizes: wide shows where, medium shows what, and details show why it is special."
   },
   {
    "id": "focus",
    "q": "Shooting a front three-quarter view, where should the focus point go?",
    "right": "The nearest headlight",
    "wrong": [
     "The far tail light",
     "The background"
    ],
    "why": "The nearest headlight is the eye of the car. If it is soft, the whole photo feels soft."
   },
   {
    "id": "wbset",
    "q": "Why pick one white balance and keep it for the whole shoot?",
    "right": "The colors match, so the set is easier to edit",
    "wrong": [
     "It makes the photos sharper",
     "It saves battery"
    ],
    "why": "On Auto, the color can drift from photo to photo. Locked in, one edit can fit them all."
   },
   {
    "id": "crop",
    "q": "You copy your master edit to the other photos. Which setting do you usually leave out?",
    "right": "Crop",
    "wrong": [
     "Highlights",
     "Vibrance"
    ],
    "why": "Every photo is framed differently, so a copied crop can chop the subject. Light and color are what should match."
   }
  ]
 },
 {
  "id": "l2-p4",
  "shots": 12,
  "level": 2,
  "number": 4,
  "title": "Freeze, Flow & Blur",
  "tagline": "Stop time, stretch time and melt backgrounds. Take the camera off autopilot.",
  "time": "About 3 hours, in parts",
  "pdf": "guides/L2-P4_Freeze-Flow-Blur_Guide.pdf",
  "keep": 4,
  "editTask": "I have edited my best freeze, pan, melted background and light trails",
  "skills": [
   {
    "id": "shutter",
    "name": "Shutter speed and motion",
    "redo": "Shots 1 and 2"
   },
   {
    "id": "pan",
    "name": "Panning",
    "redo": "Shots 3 and 4"
   },
   {
    "id": "aperture",
    "name": "Aperture and depth of field",
    "redo": "Shots 5 to 7"
   },
   {
    "id": "iso",
    "name": "ISO and grain",
    "redo": "Shots 8 to 10"
   },
   {
    "id": "manual",
    "name": "Full manual control",
    "redo": "Shots 11 and 12"
   }
  ],
  "niches": [
   "Sports",
   "Events",
   "Weddings",
   "Automotive",
   "Pets and family"
  ],
  "habit": "Keep a one-line shoot log: date, project, hours shooting, hours editing, best setting, one lesson.",
  "terms": [
   {
    "t": "Exposure triangle",
    "d": "Shutter speed, aperture and ISO, the three controls that together set how bright a photo is."
   },
   {
    "t": "Shutter speed",
    "d": "How long the camera collects light. Short freezes motion, long lets it blur. Like opening a curtain for a moment, or leaving it open."
   },
   {
    "t": "Aperture",
    "d": "The size of the hole in the lens, written as an f-number. A small number is a big hole. Like the pupil of your eye."
   },
   {
    "t": "ISO",
    "d": "How much the camera amplifies the light it caught. More amplifying adds grain."
   },
   {
    "t": "Depth of field",
    "d": "How much of the scene, front to back, looks sharp."
   },
   {
    "t": "Stop",
    "d": "A doubling or halving of light, like switching from one light bulb to two."
   },
   {
    "t": "Panning",
    "d": "Swinging the camera along with a moving subject, so it stays sharp while the background streaks."
   },
   {
    "t": "Histogram",
    "d": "A bar chart of the photo's tones, dark on the left and bright on the right."
   },
   {
    "t": "Tv mode",
    "d": "You choose the shutter speed and the camera chooses the aperture."
   },
   {
    "t": "Av mode",
    "d": "You choose the aperture and the camera chooses the shutter speed."
   },
   {
    "t": "AI Servo",
    "d": "A Canon focus mode that keeps refocusing on a moving subject while you half-press the button."
   },
   {
    "t": "Mask",
    "d": "An edit limited to one area of the photo, like painter's tape."
   }
  ],
  "quiz": [
   {
    "id": "splash",
    "q": "You want water droplets hanging still in the air. Which shutter speed?",
    "right": "1/1000",
    "wrong": [
     "1/60",
     "1/15"
    ],
    "why": "The shorter the time, the less the water can move while the camera is collecting light."
   },
   {
    "id": "pan",
    "q": "The car is sharp but the street behind it is streaked. How was that done?",
    "right": "The camera followed the car at a slowish shutter speed",
    "wrong": [
     "The camera stayed still at 1/1000",
     "The camera stayed still at 1/15"
    ],
    "why": "That is panning. Moving with the car keeps it in the same place in the frame, and the still world smears instead."
   },
   {
    "id": "melt",
    "q": "Your background is still too sharp at the lowest f-number. What helps with the lenses in this kit?",
    "right": "Zoom in, get close, and move the background farther away",
    "wrong": [
     "Zoom out to 18mm",
     "Change to f/16"
    ],
    "why": "Zoom and distance matter even more than the f-number with these lenses. f/16 would sharpen the background."
   },
   {
    "id": "trade",
    "q": "1/125 at f/8 looks right. You switch to 1/250 to freeze a runner. What keeps the brightness the same?",
    "right": "Open up to f/5.6",
    "wrong": [
     "Close down to f/11",
     "Change nothing"
    ],
    "why": "Half the time means half the light. f/5.6 is a hole with twice the area of f/8, so it evens out."
   },
   {
    "id": "blink",
    "q": "In Tv mode a low f-number is blinking. What is the camera telling you?",
    "right": "Too dark: raise the ISO or slow the shutter",
    "wrong": [
     "Too bright: lower the ISO",
     "The battery is low"
    ],
    "why": "The lens is already as wide open as it goes and it still is not enough light. A blinking high number means the opposite."
   },
   {
    "id": "shake",
    "q": "You are holding the camera at 300mm. Which shutter speed is safest against your own wobble?",
    "right": "1/500",
    "wrong": [
     "1/100",
     "1/30"
    ],
    "why": "Long zooms magnify every shake. The guide's safe speeds are about 1/30 at 18mm, 1/100 at 55mm and 1/500 at 300mm."
   },
   {
    "id": "histogram",
    "q": "Your light-trail photo has a histogram piled up on the left. Is something wrong?",
    "right": "Probably not, a night photo should lean left",
    "wrong": [
     "Yes, every good photo has a hump in the middle",
     "Yes, the ISO is too low"
    ],
    "why": "Left means dark tones, and night is mostly dark. The shape should match the scene you meant to shoot."
   },
   {
    "id": "iso",
    "q": "At a dim indoor party, people are blurry at ISO 400 with the lens wide open. What is the best trade?",
    "right": "Raise the ISO so the shutter can be faster",
    "wrong": [
     "Lower the ISO to 100 for cleaner photos",
     "Change to f/11"
    ],
    "why": "A little grain can be softened in editing. A blurry face can't be fixed."
   }
  ]
 },
 {
  "id": "l2-p5",
  "shots": 12,
  "level": 2,
  "number": 5,
  "title": "Sharp on Purpose",
  "tagline": "Stop hoping the camera guesses right. Decide exactly what's sharp, even when it's running at you.",
  "time": "About 2.5 hours",
  "pdf": "guides/L2-P5_Sharp-on-Purpose_Guide.pdf",
  "keep": 3,
  "editTask": "I have checked my shots at full size and sharpened only the keepers",
  "skills": [
   {
    "id": "point",
    "name": "Choosing the focus point",
    "redo": "Shots 1 to 4"
   },
   {
    "id": "manual",
    "name": "Focusing by hand",
    "redo": "Shots 5 to 7"
   },
   {
    "id": "track",
    "name": "Tracking moving subjects",
    "redo": "Shots 8 to 10"
   },
   {
    "id": "story",
    "name": "Telling a story with focus",
    "redo": "Shots 11 and 12"
   },
   {
    "id": "blur",
    "name": "Diagnosing blur",
    "redo": "the blur doctor on your misses"
   }
  ],
  "niches": [
   "Weddings",
   "Pets and family",
   "Sports",
   "Product"
  ],
  "habit": "Cull in three quick passes: reject the misses, flag the possibles, star the best.",
  "terms": [
   {
    "t": "AF point",
    "d": "One of the little boxes in the viewfinder where the camera can focus. The T3 has nine. Like the dot of a laser pointer."
   },
   {
    "t": "One Shot",
    "d": "A Canon focus mode that focuses once, then locks. For things that stay still."
   },
   {
    "t": "Focus and recompose",
    "d": "Lock focus on the subject, then shift the frame before you shoot. Like holding your place in a book with a finger."
   },
   {
    "t": "Prefocus",
    "d": "Focus on a spot before the action arrives there, like holding the door before the guest reaches it."
   },
   {
    "t": "Keeper rate",
    "d": "Sharp photos divided by photos taken. Watching it climb shows you are improving."
   }
  ],
  "quiz": [
   {
    "id": "guess",
    "q": "You photograph a friend behind a flower pot, using all nine points. The pot is sharp and your friend is not. Why?",
    "right": "The camera usually grabs whatever is closest",
    "wrong": [
     "The lens is broken",
     "The shutter speed was too slow"
    ],
    "why": "The camera doesn't know who matters to you. Pick one point and put it on your friend."
   },
   {
    "id": "mode",
    "q": "A dog is running toward you. Which focus mode?",
    "right": "AI Servo",
    "wrong": [
     "One Shot",
     "Manual focus, turning the ring as it runs"
    ],
    "why": "AI Servo keeps refocusing while you half-press. One Shot would lock where the dog used to be."
   },
   {
    "id": "recompose",
    "q": "You lock focus, slide the frame, and the subject goes soft every time. What is the likely cause?",
    "right": "The camera is in AI Servo",
    "wrong": [
     "The camera is in One Shot",
     "The ISO is too low"
    ],
    "why": "AI Servo refocuses as soon as you slide. Focus and recompose needs One Shot, or you can move the focus point instead."
   },
   {
    "id": "smear",
    "q": "The runner is smeared but the fence behind is crisp. What is the cure?",
    "right": "A faster shutter speed",
    "wrong": [
     "A different focus point",
     "A steadier grip"
    ],
    "why": "Only the subject blurred, so it moved while the shutter was open. If the camera had shaken, the fence would be smeared too."
   },
   {
    "id": "shake",
    "q": "Everything in the photo is smeared in the same direction. What happened?",
    "right": "The camera moved during the shot",
    "wrong": [
     "Focus landed on the wrong thing",
     "The subject moved"
    ],
    "why": "When everything smears one way, it is camera shake. Use a faster shutter or lean on something solid."
   },
   {
    "id": "hunt",
    "q": "Your lens hunts back and forth on a plain white wall. What do you do?",
    "right": "Aim at an edge the same distance away, then reframe",
    "wrong": [
     "Press the shutter harder",
     "Turn the focus ring while the lens is on AF"
    ],
    "why": "Autofocus needs contrast to grab. Forcing the ring while the switch is on AF can harm the lens."
   },
   {
    "id": "fence",
    "q": "You are shooting through a fence at a football field. How do you make the fence nearly vanish?",
    "right": "Get right up to it, zoom in and focus by hand beyond it",
    "wrong": [
     "Step well back and use f/16",
     "Let all nine points choose"
    ],
    "why": "Something that close, at a long zoom and a low f-number, blurs away. Focusing by hand stops the camera grabbing the wire."
   },
   {
    "id": "sharpen",
    "q": "The eyes are out of focus. How much will the Sharpening slider help?",
    "right": "Hardly at all",
    "wrong": [
     "Completely, if you set it to 100",
     "Completely, if you add a mask"
    ],
    "why": "Sharpening strengthens edges that are already there. It can't bring back focus that landed somewhere else."
   }
  ]
 },
 {
  "id": "l2-p6",
  "shots": 12,
  "level": 2,
  "number": 6,
  "title": "The RAW Rescue",
  "tagline": "Take photos that look ruined, then bring them back from the dead with RAW files.",
  "time": "About 3 hours",
  "pdf": "guides/L2-P6_RAW-Rescue_Guide.pdf",
  "keep": 3,
  "editTask": "I have rescued Shot 2 and finished my Top 3",
  "skills": [
   {
    "id": "raw",
    "name": "Shooting and stretching RAW",
    "redo": "Shots 1 to 3"
   },
   {
    "id": "wb",
    "name": "White balance",
    "redo": "Shots 4 to 6"
   },
   {
    "id": "highlights",
    "name": "Protecting highlights",
    "redo": "Shots 7 and 8"
   },
   {
    "id": "masks",
    "name": "Masks",
    "redo": "the sky and subject masks on Shot 9"
   },
   {
    "id": "grade",
    "name": "Color grading and black and white",
    "redo": "Shots 10 and 11"
   }
  ],
  "niches": [
   "Real estate",
   "Weddings",
   "Product",
   "Portraits",
   "Food and restaurant"
  ],
  "habit": "Use one folder shape for every job: RAW, EDITS, EXPORTS.",
  "terms": [
   {
    "t": "RAW",
    "d": "The untouched data from the camera's sensor. A film negative, or the ingredients of a cake before baking."
   },
   {
    "t": "JPEG",
    "d": "A finished photo. The camera has already chosen the color and contrast and thrown away what it didn't use."
   },
   {
    "t": "Clipping",
    "d": "Areas so bright or dark that no detail was recorded. Like shouting into a microphone until it only crackles."
   },
   {
    "t": "Dynamic range",
    "d": "The span from darkest to brightest a camera can record at once, like how low and high a singer can go."
   },
   {
    "t": "Color grading",
    "d": "Adding chosen tints to shadows and highlights for mood. A film's signature look."
   }
  ],
  "quiz": [
   {
    "id": "blue",
    "q": "You shot a whole set in RAW and it all came out blue. The white balance was on Tungsten. How bad is it?",
    "right": "Not bad, you can correct it fully in editing",
    "wrong": [
     "Terrible, the photos are lost",
     "Bad, only black and white can save them"
    ],
    "why": "RAW keeps the sensor's data, so white balance can be chosen afterward. A JPEG has the wrong color baked in."
   },
   {
    "id": "white",
    "q": "Part of a cloud was recorded as pure white. Can RAW bring the detail back?",
    "right": "No, nothing was recorded there",
    "wrong": [
     "Yes, always",
     "Yes, if you raise Exposure"
    ],
    "why": "RAW can recover slightly bright areas sometimes, but pure white has no information in it at all."
   },
   {
    "id": "window",
    "q": "You photograph a dim room with a bright window. What do you expose for?",
    "right": "The window, then lift the room later",
    "wrong": [
     "The darkest corner of the room",
     "The floor, then darken the window later"
    ],
    "why": "Dark areas are easier to lift than white areas are to recover, so protect the brightest part you care about."
   },
   {
    "id": "graph",
    "q": "You are shooting RAW. Where should the histogram sit?",
    "right": "Close to the right edge without touching it",
    "wrong": [
     "Piled against the right edge",
     "Piled against the left edge"
    ],
    "why": "Bright without clipping gives you the cleanest file to work with. Touching the edge means detail is being lost."
   },
   {
    "id": "flat",
    "q": "Side by side, your RAW looks duller than the JPEG. Is something wrong?",
    "right": "No, the JPEG was already edited in the camera",
    "wrong": [
     "Yes, the RAW file is damaged",
     "Yes, the lens needs cleaning"
    ],
    "why": "The camera adds contrast, color and sharpening to the JPEG. The RAW is waiting for you to do that."
   },
   {
    "id": "mask",
    "q": "The sky looks great but the car under it is too dark. What is the best fix?",
    "right": "Mask the car and brighten only that",
    "wrong": [
     "Raise Exposure for the whole photo",
     "Raise Vibrance"
    ],
    "why": "Brightening everything would wash out the sky. A mask changes one area and leaves the rest alone."
   },
   {
    "id": "grade",
    "q": "A friend looks at your photo and says \"nice filter\". What does the guide suggest?",
    "right": "Pull the color grade back",
    "wrong": [
     "Push the color grade further",
     "Export it again as a JPEG"
    ],
    "why": "A grade works best when people feel it without noticing it. \"Nice photo\" is the comment you want."
   },
   {
    "id": "burst",
    "q": "You want a long burst of a running dog. Why might RAW be a poor choice on the T3?",
    "right": "It fills the camera's memory after a few quick frames",
    "wrong": [
     "It only works on a tripod",
     "It turns off autofocus"
    ],
    "why": "RAW files are much bigger, so the camera has to pause sooner. For long bursts, JPEG keeps going longer."
   }
  ]
 }
];
