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
 },
 {
  "id": "l3-p7",
  "shots": 12,
  "level": 3,
  "number": 7,
  "title": "Shape the Light",
  "tagline": "Build a photo studio out of a window, a lamp and things from the kitchen drawer.",
  "time": "About 3 hours, in parts",
  "pdf": "guides/L3-P7_Shape-the-Light_Guide.pdf",
  "keep": 3,
  "editTask": "I have edited three favorites with three different moods",
  "skills": [
   {
    "id": "soft",
    "name": "Hard and soft light",
    "redo": "Shots 1, 2 and 6"
   },
   {
    "id": "shape",
    "name": "Adding white, adding black",
    "redo": "Shots 3 and 4"
   },
   {
    "id": "lamp",
    "name": "Placing one light",
    "redo": "Shots 5, 7 and 8"
   },
   {
    "id": "flash",
    "name": "Taming flash",
    "redo": "Shots 9 and 10"
   },
   {
    "id": "key",
    "name": "Low key and high key",
    "redo": "Shots 11 and 12"
   }
  ],
  "niches": [
   "Product",
   "Food and restaurant",
   "Portraits",
   "Brand"
  ],
  "habit": "Keep a lighting notebook: sketch the subject, camera, light and cards for every shot you like.",
  "terms": [
   {
    "t": "Hard light",
    "d": "Light from a small or faraway source, with crisp shadow edges. Direct sun or a bare bulb."
   },
   {
    "t": "Soft light",
    "d": "Light from a big or close source, with gentle shadow edges. A cloudy sky or a curtained window."
   },
   {
    "t": "Diffuser",
    "d": "Something see-through that spreads light and softens shadows, like a lampshade or a cloud over the sun."
   },
   {
    "t": "Negative fill",
    "d": "Using something black to deepen shadows. Like closing the curtains on one side of a room."
   },
   {
    "t": "Rim light",
    "d": "Light from behind that outlines the subject, like the glow around a cloud hiding the sun."
   },
   {
    "t": "Falloff",
    "d": "How quickly light fades with distance, like the warmth of a campfire as you step back."
   },
   {
    "t": "Low key",
    "d": "A photo made mostly of dark tones, like a mystery film."
   },
   {
    "t": "High key",
    "d": "A photo made mostly of bright tones, like a yogurt commercial."
   },
   {
    "t": "Dodge and burn",
    "d": "Brightening some areas and darkening others by hand to guide the eye."
   }
  ],
  "quiz": [
   {
    "id": "sun",
    "q": "The sun is enormous. So why does it make such hard shadows?",
    "right": "It is so far away that it acts like a tiny light",
    "wrong": [
     "It is too bright to be soft",
     "Its light is too warm"
    ],
    "why": "What counts is how big the light looks from where your subject is. Clouds spread the sun across the whole sky, which is why they soften it."
   },
   {
    "id": "soften",
    "q": "Your lamp gives harsh shadows and you own nothing to soften it. What works?",
    "right": "Point it at a white wall and use the bounce",
    "wrong": [
     "Move it farther from the subject",
     "Lower the ISO"
    ],
    "why": "The wall becomes the light, and it is big. Moving the lamp away makes it look smaller, so the shadows get harder."
   },
   {
    "id": "black",
    "q": "A white mug on a white table looks shapeless. What do you try?",
    "right": "Black card just out of frame on one side",
    "wrong": [
     "White card on both sides",
     "A second lamp from the front"
    ],
    "why": "Black takes light away, so an edge darkens and the shape appears. More white would flatten it further."
   },
   {
    "id": "falloff",
    "q": "You want the background to go dark without touching it. What do you do?",
    "right": "Move the lamp closer to the subject and expose for the subject",
    "wrong": [
     "Move the lamp back toward the camera",
     "Add white cards around the subject"
    ],
    "why": "Light fades fast. Double the distance gives a quarter of the light, so a close lamp leaves the background far behind."
   },
   {
    "id": "manual",
    "q": "Why does this project use M on the mode dial?",
    "right": "So the brightness stays put when you move the light",
    "wrong": [
     "Because the flash needs it",
     "Because it gives sharper photos"
    ],
    "why": "In automatic modes the camera cancels out your changes. In M, what you see is what the light did."
   },
   {
    "id": "noon",
    "q": "A friend stands with their back to the midday sun and their face is dark. Which fix came from this project?",
    "right": "Pop-up flash with tissue, power turned down",
    "wrong": [
     "Pop-up flash at full power, up close",
     "Negative fill with a black T-shirt"
    ],
    "why": "A little softened flash lifts the shadow without looking like flash. Black fabric would make the face darker."
   },
   {
    "id": "mix",
    "q": "One side of your subject is blue and the other is orange. What happened?",
    "right": "Window light and a warm bulb were mixed",
    "wrong": [
     "The lens needs correcting",
     "The ISO was too high"
    ],
    "why": "Daylight is blue compared with a household bulb. White balance can only fix one of them, so use a single source unless you want the mix."
   },
   {
    "id": "add",
    "q": "Your one-light photo feels nearly right. What is the working order the guide suggests?",
    "right": "Look first, then add one card only if it is needed",
    "wrong": [
     "Add a second light, then a third",
     "Turn the room lights back on"
    ],
    "why": "Every light adds shadows and confusion. Professionals often take lights away."
   }
  ]
 },
 {
  "id": "l3-p8",
  "shots": 12,
  "level": 3,
  "number": 8,
  "title": "The Dream Machine",
  "tagline": "Paint with light, turn trees into brushstrokes, and photograph a ghost.",
  "time": "About 3 hours, over two evenings",
  "pdf": "guides/L3-P8_Dream-Machine_Guide.pdf",
  "keep": 3,
  "editTask": "I have edited my Top 3 and one beautiful mistake",
  "skills": [
   {
    "id": "bokeh",
    "name": "Making light circles",
    "redo": "Shots 1 to 3"
   },
   {
    "id": "icm",
    "name": "Moving the camera on purpose",
    "redo": "Shots 4 to 6"
   },
   {
    "id": "long",
    "name": "Long exposures",
    "redo": "Shots 7 to 9"
   },
   {
    "id": "paint",
    "name": "Light painting",
    "redo": "Shots 10 to 12"
   }
  ],
  "niches": [
   "Fine art",
   "Automotive",
   "Events",
   "Portraits"
  ],
  "habit": "Keep a swipe file of images you love, each with one reason why.",
  "terms": [
   {
    "t": "Bokeh",
    "d": "The look of the blurry parts of a photo, especially soft light circles. Say BOH-keh."
   },
   {
    "t": "ICM",
    "d": "Intentional camera movement: moving the camera during the shot, like dragging a brush through wet paint."
   },
   {
    "t": "Long exposure",
    "d": "A shutter speed of about a second or more."
   },
   {
    "t": "Light painting",
    "d": "Lighting a dark scene by hand while the shutter is open. Spray paint made of light."
   },
   {
    "t": "Bulb",
    "d": "A setting where the shutter stays open as long as the button is held."
   },
   {
    "t": "Limited edition",
    "d": "Prints sold in a fixed number, usually numbered and signed. Once they are gone, no more are made."
   }
  ],
  "quiz": [
   {
    "id": "circles",
    "q": "You want big glowing circles behind a flower. Where should the street lights be?",
    "right": "Far behind the flower",
    "wrong": [
     "Right next to the flower",
     "Behind you, lighting the flower"
    ],
    "why": "Close subject, distant lights, long zoom and the lowest f-number. The more distance behind, the bigger the circles."
   },
   {
    "id": "hotspot",
    "q": "Your light-painted car has one patch that is far too bright. What went wrong?",
    "right": "The flashlight stopped moving there",
    "wrong": [
     "The ISO was too low",
     "The camera was on a support"
    ],
    "why": "Light builds up wherever the beam rests. Keep it moving the whole time."
   },
   {
    "id": "painter",
    "q": "You walk through your own light painting but don't show up. Why?",
    "right": "No light touched you for long enough to record",
    "wrong": [
     "The camera focused on the car",
     "The self-timer removed you"
    ],
    "why": "In the dark, only what the light touches appears. Dark clothes and keeping out of the beam finish the trick."
   },
   {
    "id": "ghost",
    "q": "How do you make yourself a see-through ghost in a 10-second exposure?",
    "right": "Stand still for about half of it, then leave",
    "wrong": [
     "Run across the frame once, quickly",
     "Stand still for the full 10 seconds"
    ],
    "why": "Half the time records you and the other half records the background through you. Stay throughout and you look solid."
   },
   {
    "id": "silk",
    "q": "Your silky waterfall photo is just a white mush. What would help most?",
    "right": "Include a rock or something steady",
    "wrong": [
     "Move the camera as well",
     "Use an even longer shutter"
    ],
    "why": "One sharp thing gives the eye a place to rest and makes the blur look deliberate."
   },
   {
    "id": "beach",
    "q": "You are swiping the camera at a beach horizon. Which direction?",
    "right": "Side to side",
    "wrong": [
     "Up and down",
     "In circles"
    ],
    "why": "Follow the lines of the scene. Horizons run sideways and trees run up and down."
   },
   {
    "id": "hunt",
    "q": "It is dark and the lens hunts instead of taking the photo. What is the routine?",
    "right": "Focus with a light on, then switch the lens to MF",
    "wrong": [
     "Switch to AI Servo",
     "Raise the f-number until it works"
    ],
    "why": "Autofocus needs light. Once focus is set, MF stops the camera from searching again."
   },
   {
    "id": "bright",
    "q": "Your 30-second light painting is too bright all over. What can you change?",
    "right": "Walk faster or use a higher f-number",
    "wrong": [
     "Walk slower or use a lower f-number",
     "Turn the camera's stabilizer on"
    ],
    "why": "Less time under the beam or a smaller opening both let in less light."
   }
  ]
 },
 {
  "id": "l3-p9",
  "shots": 12,
  "level": 3,
  "number": 9,
  "title": "The Eight-Frame Story",
  "tagline": "Follow one person doing something they love, and tell it in eight photos with no words needed.",
  "time": "About 3.5 hours",
  "pdf": "guides/L3-P9_Eight-Frame-Story_Guide.pdf",
  "keep": 8,
  "editTask": "I have chosen my eight, matched them with my own preset and put them in order",
  "skills": [
   {
    "id": "cover",
    "name": "Covering a scene",
    "redo": "Shots 4 to 7"
   },
   {
    "id": "moment",
    "name": "Catching the moment",
    "redo": "Shots 8 and 9"
   },
   {
    "id": "people",
    "name": "Putting people at ease",
    "redo": "Shot 3"
   },
   {
    "id": "order",
    "name": "Putting photos in order",
    "redo": "the three-frame version"
   },
   {
    "id": "preset",
    "name": "Making a preset",
    "redo": "the preset steps on an older set"
   }
  ],
  "niches": [
   "Brand",
   "Weddings",
   "Pets and family",
   "Events",
   "Nonprofits"
  ],
  "habit": "Send the people you photograph three to five finished photos within a week, with a thank-you.",
  "terms": [
   {
    "t": "Photo essay",
    "d": "A set of photos that tells a story in order, like a comic strip without speech bubbles."
   },
   {
    "t": "Sequence",
    "d": "Several views of one action, the way a film cuts between angles."
   },
   {
    "t": "Decisive moment",
    "d": "The split second when everything lines up. The top of a jump."
   },
   {
    "t": "Preset",
    "d": "A saved set of edits you can apply in one click. A favorite spice mix in a jar."
   },
   {
    "t": "Candid",
    "d": "A photo of someone acting naturally, not posing."
   },
   {
    "t": "Retainer",
    "d": "An agreed fee for regular work, such as a set number of photos every month."
   }
  ],
  "quiz": [
   {
    "id": "missing",
    "q": "You are covering a baker. You have hands, a portrait and an over-the-shoulder shot. What is missing from the four angles?",
    "right": "A wide view of the bakery",
    "wrong": [
     "Another close-up of the hands",
     "A black and white version"
    ],
    "why": "Hands show what they do, the face shows who, over the shoulder shows what they see, and wide shows where."
   },
   {
    "id": "pretty",
    "q": "A beautiful photo doesn't fit the feeling of your story. What do you do?",
    "right": "Leave it out of the set",
    "wrong": [
     "Open the story with it",
     "Edit it in a completely different style"
    ],
    "why": "One photo that doesn't belong weakens the rest. Save it for something else."
   },
   {
    "id": "preset",
    "q": "Which setting should you leave out when saving your preset?",
    "right": "Exposure",
    "wrong": [
     "Grain",
     "Color grading"
    ],
    "why": "Exposure, white balance, crop and masks change from photo to photo. A preset should carry the look, not the corrections."
   },
   {
    "id": "similar",
    "q": "Two wide shots sit side by side in your story and it drags. What is the fix?",
    "right": "Follow the wide one with a close one",
    "wrong": [
     "Add a third wide shot",
     "Make both of them bigger"
    ],
    "why": "Changing size gives the story rhythm. Two similar photos in a row feel like a hiccup."
   },
   {
    "id": "stiff",
    "q": "Your subject is stiff in front of the camera. What does the guide suggest first?",
    "right": "Put the camera down and chat about their work",
    "wrong": [
     "Use the flash to keep things quick",
     "Tell them to act natural"
    ],
    "why": "People relax when they talk about what they love. The first ten minutes without a camera pay off later."
   },
   {
    "id": "kid",
    "q": "Your story includes a neighbor's 14-year-old. Who do you ask before sharing it?",
    "right": "A parent or guardian",
    "wrong": [
     "Only the 14-year-old",
     "Nobody, if it was shot outdoors"
    ],
    "why": "For anyone under 18, get permission from a parent or guardian. Take photos down if anyone asks later."
   },
   {
    "id": "test",
    "q": "How do you test whether the order works?",
    "right": "Show the eight to someone and let them tell you the story",
    "wrong": [
     "Explain the story while they look",
     "Sort them by the time they were taken"
    ],
    "why": "If the viewer gets lost without your help, you have found the photo to move or replace."
   },
   {
    "id": "shutter",
    "q": "In Av mode indoors, the shutter drops to 1/40 while a person is moving. What do you change?",
    "right": "Raise the ISO",
    "wrong": [
     "Raise the f-number",
     "Lower the ISO"
    ],
    "why": "The guide says to stay above 1/125 for people. More ISO lets the camera pick a faster shutter, while a higher f-number would slow it further."
   }
  ]
 },
 {
  "id": "l4-p10",
  "shots": 12,
  "level": 4,
  "number": 10,
  "title": "Face Time",
  "tagline": "Make someone say \"wow, is that really me?\" The camera is the easy part. The conversation is the magic.",
  "time": "About 2.5 hours",
  "pdf": "guides/L4-P10_Face-Time_Guide.pdf",
  "keep": 5,
  "editTask": "I have retouched my Top 5 lightly and honestly",
  "skills": [
   {
    "id": "patterns",
    "name": "Flattering light patterns",
    "redo": "Shots 1 to 4"
   },
   {
    "id": "directing",
    "name": "Directing people",
    "redo": "Shots 6, 7 and 12"
   },
   {
    "id": "distance",
    "name": "Distance and lens for faces",
    "redo": "Shot 5"
   },
   {
    "id": "world",
    "name": "Showing someone's world",
    "redo": "Shots 8 to 10"
   },
   {
    "id": "retouch",
    "name": "Natural retouching",
    "redo": "the blemish and skin steps on one portrait"
   }
  ],
  "niches": [
   "Portraits",
   "Weddings",
   "Pets and family",
   "Brand",
   "Automotive"
  ],
  "habit": "Get a signed release before showing a portrait in ads or on a business page.",
  "terms": [
   {
    "t": "Catchlight",
    "d": "The sparkle of light reflected in the eyes. Without it, eyes look lifeless."
   },
   {
    "t": "Open shade",
    "d": "Shade with open sky in front of it, like a porch. Like sitting under a big umbrella on a bright day."
   },
   {
    "t": "Headshot",
    "d": "A tight portrait used for work and profiles. A handshake in photo form."
   },
   {
    "t": "Environmental portrait",
    "d": "A person shown with the place or thing that defines them, like a chef in the kitchen."
   },
   {
    "t": "Model release",
    "d": "A signed OK to use someone's picture for advertising or promotion. A permission slip."
   },
   {
    "t": "Loop light",
    "d": "A portrait light pattern with a small nose shadow. It suits nearly everyone."
   },
   {
    "t": "Rembrandt light",
    "d": "A portrait light pattern with a small triangle of light on the far cheek."
   },
   {
    "t": "Split light",
    "d": "A portrait light pattern with one half of the face bright and the other dark."
   }
  ],
  "quiz": [
   {
    "id": "nose",
    "q": "In a tight headshot, your friend's nose looks too big. What do you change?",
    "right": "Step back and zoom in",
    "wrong": [
     "Step closer and zoom out to 18mm",
     "Lower the f-number"
    ],
    "why": "Up close, whatever is nearest looks oversized, and on a face that is the nose. A few steps back evens it out."
   },
   {
    "id": "turn",
    "q": "You are by a window and want to go from loop light to Rembrandt light. What moves?",
    "right": "The person turns a little farther from the window",
    "wrong": [
     "The person turns to face the window",
     "You raise the ISO"
    ],
    "why": "Turn the person, not the window. As they turn away you pass through loop, Rembrandt and split."
   },
   {
    "id": "dead",
    "q": "The portrait is sharp and well lit, but the eyes look lifeless. What is missing?",
    "right": "Catchlights",
    "wrong": [
     "A lower ISO",
     "More contrast"
    ],
    "why": "A sparkle of reflected light brings eyes alive. Have them tilt or turn toward the window until you see it."
   },
   {
    "id": "say",
    "q": "Which direction is most likely to get a natural expression?",
    "right": "\"Walk toward me and tell me about your first job\"",
    "wrong": [
     "\"Just act natural\"",
     "\"Smile!\""
    ],
    "why": "Give people something to do and the expression follows. Telling them to act natural makes them think about their face."
   },
   {
    "id": "crop",
    "q": "You are framing a half-length portrait. Where should the edge cut the arm?",
    "right": "Between the elbow and the shoulder or wrist",
    "wrong": [
     "Right at the elbow",
     "Right at the wrist"
    ],
    "why": "Cropping at a joint looks as if something is missing. Between joints looks deliberate."
   },
   {
    "id": "mole",
    "q": "Your subject has a mole and a fresh pimple. What does the 10-year test say?",
    "right": "Remove the pimple, keep the mole",
    "wrong": [
     "Remove both",
     "Remove the mole, keep the pimple"
    ],
    "why": "Take out what will be gone in two weeks and keep what will be there in ten years, unless they ask."
   },
   {
    "id": "group",
    "q": "You add a second person and one of them is soft. What setting helps?",
    "right": "f/8 instead of the lowest f-number",
    "wrong": [
     "f/3.5 instead of f/8",
     "A lower ISO"
    ],
    "why": "Two faces are rarely the same distance away. A higher f-number makes the sharp slice thicker."
   },
   {
    "id": "release",
    "q": "You want to use a friend's portrait in an ad for your business. What do you need?",
    "right": "Their written permission",
    "wrong": [
     "Nothing, because you took the photo",
     "A credit line with their name"
    ],
    "why": "Using a face to promote something calls for a signed release. A parent or guardian signs for anyone under 18."
   }
  ]
 },
 {
  "id": "l4-p11",
  "shots": 12,
  "level": 4,
  "number": 11,
  "title": "Out in the Wild",
  "tagline": "Cover a car meet, market or street fair like a pro, and come home with the whole story.",
  "time": "About 4 hours",
  "pdf": "guides/L4-P11_Out-in-the-Wild_Guide.pdf",
  "keep": 12,
  "editTask": "I have culled twice, edited my final twelve and added captions",
  "skills": [
   {
    "id": "anticipate",
    "name": "Anticipating the moment",
    "redo": "Shots 7 and 9"
   },
   {
    "id": "stage",
    "name": "Finding a stage and waiting",
    "redo": "Shots 4 to 6"
   },
   {
    "id": "coverage",
    "name": "Covering a whole event",
    "redo": "the coverage grid at another event"
   },
   {
    "id": "welcome",
    "name": "Approaching people",
    "redo": "Shot 8"
   }
  ],
  "niches": [
   "Events",
   "Weddings",
   "Automotive",
   "Sports",
   "Nonprofits"
  ],
  "habit": "Follow up within 48 hours: five best photos and a friendly note.",
  "terms": [
   {
    "t": "Zone focusing",
    "d": "Setting focus and f-number in advance so everything in a certain range is sharp. Leaving a wide net in the water."
   },
   {
    "t": "Fishing",
    "d": "Choosing a good background and waiting for a person to walk into it."
   },
   {
    "t": "Layers",
    "d": "Several points of interest at different depths, like a busy stage play."
   },
   {
    "t": "Editorial use",
    "d": "Photos that inform, such as news or a magazine article."
   },
   {
    "t": "Commercial use",
    "d": "Photos that promote or sell something, such as a billboard."
   }
  ],
  "quiz": [
   {
    "id": "sign",
    "q": "Two friends are leaning in toward each other, grinning. When do you start shooting?",
    "right": "Now, before the laugh",
    "wrong": [
     "Once they are laughing",
     "After you have checked the last photo"
    ],
    "why": "Leaning in is the sign that a laugh is coming. Shoot on the sign and you'll catch the peak."
   },
   {
    "id": "stage",
    "q": "You find a beautiful patch of light on an empty sidewalk. What does a street photographer do?",
    "right": "Frame it and give it ten minutes",
    "wrong": [
     "Move on, since nobody is there",
     "Follow people until one looks interesting"
    ],
    "why": "Good street photographers don't chase. They pick the stage and let life walk in."
   },
   {
    "id": "gap",
    "q": "Back home, your 200 event photos are all medium shots of cars. What did you skip?",
    "right": "The wide and detail columns of the coverage grid",
    "wrong": [
     "The second memory card",
     "The black and white edits"
    ],
    "why": "An event needs wide, medium and detail, for the place, the people, the star and the action."
   },
   {
    "id": "backs",
    "q": "Your crowd photos are full of people's backs. Where should you stand?",
    "right": "Beside the attraction, looking back at the crowd",
    "wrong": [
     "Farther behind the audience",
     "In the same spot, zoomed in"
    ],
    "why": "Go where the faces are looking. That usually means next to whatever they came to see."
   },
   {
    "id": "no",
    "q": "Someone notices your camera and shakes their head. What do you do?",
    "right": "Smile, lower the camera, and delete the photo if they ask",
    "wrong": [
     "Keep shooting, since it is a public place",
     "Switch to the long lens and carry on"
    ],
    "why": "Being allowed to do something doesn't make it kind. Friendly photographers are welcome back."
   },
   {
    "id": "ad",
    "q": "A drinks company wants your candid of a woman laughing for its billboard. What kind of use is that?",
    "right": "Commercial, so you need her release",
    "wrong": [
     "Editorial, so you can simply sell it",
     "Personal, so nothing is needed"
    ],
    "why": "A billboard promotes something. Editorial use informs, such as a news story about the event."
   },
   {
    "id": "zone",
    "q": "You set 18mm, f/8 and manual focus at about 8 feet. What do you gain?",
    "right": "You can shoot at once without waiting for focus",
    "wrong": [
     "The background melts away",
     "You can use a slower shutter for walkers"
    ],
    "why": "Zone focusing makes a deep range sharp in advance, which is ideal for quick moments nearby."
   },
   {
    "id": "remove",
    "q": "A stranger's arm pokes into your best event photo. What is the honest fix?",
    "right": "Crop tighter",
    "wrong": [
     "Erase the person with the Remove tool",
     "Add someone else in front"
    ],
    "why": "People trust event photos to show what happened. Light and crop are fair, but adding or removing people isn't."
   }
  ]
 },
 {
  "id": "l4-p12",
  "shots": 12,
  "level": 4,
  "number": 12,
  "title": "Pick Your Lane",
  "tagline": "Taste four genres in one project, then build the portfolio that shows the world who you are.",
  "time": "Three mini-shoots and about 2 hours of editing",
  "pdf": "guides/L4-P12_Pick-Your-Lane_Guide.pdf",
  "keep": 12,
  "editTask": "I have cut my portfolio to 12 to 15 photos and put them in order",
  "skills": [
   {
    "id": "night",
    "name": "Landscapes after dark",
    "redo": "Shots 1 to 3"
   },
   {
    "id": "food",
    "name": "Food",
    "redo": "Shots 4 to 6"
   },
   {
    "id": "close",
    "name": "Close-ups and texture",
    "redo": "Shots 7 to 9"
   },
   {
    "id": "interior",
    "name": "Interiors with straight walls",
    "redo": "Shots 10 to 12"
   },
   {
    "id": "choose",
    "name": "Choosing a portfolio",
    "redo": "the sleep-on-it cut"
   }
  ],
  "niches": [
   "Landscape and prints",
   "Food and restaurant",
   "Real estate",
   "Fine art"
  ],
  "habit": "Refresh your portfolio every three months: add your two best, remove your two weakest.",
  "terms": [
   {
    "t": "Portfolio",
    "d": "A small, carefully chosen set of your best work. A tasting menu, not the whole pantry."
   },
   {
    "t": "Niche",
    "d": "The type of photography you become known for, like a bakery famous for one cake."
   },
   {
    "t": "Verticals",
    "d": "The upright lines of walls and doors. They should stand like books on a shelf."
   },
   {
    "t": "Hero ingredient",
    "d": "The part of a dish you want people to crave. The melting cheese, not the plate."
   }
  ],
  "quiz": [
   {
    "id": "lean",
    "q": "The walls in your kitchen photo lean inward. What went wrong?",
    "right": "The camera was tilted up or down",
    "wrong": [
     "The camera was too far away",
     "The f-number was too high"
    ],
    "why": "Keep the camera level and walls stay upright. If you need more ceiling, raise the whole camera instead of tilting it."
   },
   {
    "id": "stars",
    "q": "At 18mm your stars came out as short lines. What do you change?",
    "right": "Use a shorter shutter, about 15 seconds or less",
    "wrong": [
     "Use a longer shutter, about 60 seconds",
     "Hold the camera in your hands"
    ],
    "why": "The Earth turns while the shutter is open. At 18mm, about 15 seconds is the limit before points stretch."
   },
   {
    "id": "burger",
    "q": "What is the best angle for a tall, layered burger?",
    "right": "Straight on",
    "wrong": [
     "Straight down",
     "From behind and above"
    ],
    "why": "The layers are the point, and you only see them from the side. Save straight down for pizza and table spreads."
   },
   {
    "id": "front",
    "q": "Your dish looks flat and dull by the window. Where should the light come from?",
    "right": "Behind or beside the plate",
    "wrong": [
     "Behind the camera",
     "The pop-up flash"
    ],
    "why": "Side and back light show texture, shine and steam. Front light hides them."
   },
   {
    "id": "rock",
    "q": "In a close-up at the lens's nearest focus, how do you fine-tune sharpness?",
    "right": "Rock gently forward and back",
    "wrong": [
     "Zoom out to 18mm",
     "Use the lowest f-number"
    ],
    "why": "At that distance the sharp slice is very thin, so tiny movements of the camera work better than the focus ring."
   },
   {
    "id": "excuse",
    "q": "One portfolio photo needs an explanation: \"It was raining, but...\" Keep it?",
    "right": "No, cut it",
    "wrong": [
     "Yes, with a caption that explains",
     "Yes, but hide it in the middle"
    ],
    "why": "A portfolio is only as strong as its weakest photo. Viewers won't hear the story behind it."
   },
   {
    "id": "last",
    "q": "Your best photo goes first. Where does the second best go?",
    "right": "Last",
    "wrong": [
     "Second",
     "In the middle"
    ],
    "why": "People remember the first and last things they see, so finish strongly."
   },
   {
    "id": "baby",
    "q": "You have one lovely newborn photo, but you never want to shoot newborns. Does it go in?",
    "right": "No, portfolios attract more of what they show",
    "wrong": [
     "Yes, a good photo always belongs",
     "Yes, variety gets you more work"
    ],
    "why": "Show the work you want to be hired for. A clear theme is easier to remember and recommend."
   }
  ]
 },
 {
  "id": "l5-p13",
  "shots": 12,
  "level": 5,
  "number": 13,
  "title": "The Practice Client",
  "tagline": "Run one complete job from first hello to final delivery, with a real person and no money on the line.",
  "time": "About 5 hours, spread over a week or two",
  "pdf": "guides/L5-P13_Practice-Client_Guide.pdf",
  "keep": 5,
  "editTask": "I have edited, exported in two sizes and delivered the photos",
  "skills": [
   {
    "id": "brief",
    "name": "Turning a brief into a shot list",
    "redo": "the seven questions with a new person"
   },
   {
    "id": "run",
    "name": "Running a shoot",
    "redo": "the pre-flight check"
   },
   {
    "id": "batch",
    "name": "Fast, consistent editing",
    "redo": "the culling funnel"
   },
   {
    "id": "deliver",
    "name": "Delivering and following up",
    "redo": "the delivery message"
   }
  ],
  "niches": [
   "Brand",
   "Automotive",
   "Real estate",
   "Food and restaurant",
   "Product"
  ],
  "habit": "Ask for the testimonial within a day of delivery, and only use real words from real clients.",
  "terms": [
   {
    "t": "Brief",
    "d": "A short summary of what the client needs and why. A recipe card before cooking."
   },
   {
    "t": "Scope",
    "d": "What's included, and what isn't. Like a menu, where extra fries cost extra."
   },
   {
    "t": "Turnaround",
    "d": "The time from shoot to delivery."
   },
   {
    "t": "Client gallery",
    "d": "A private web page where clients view and download their photos."
   },
   {
    "t": "Testimonial",
    "d": "A few sentences from a real client about working with you, shared with their approval."
   }
  ],
  "quiz": [
   {
    "id": "list",
    "q": "You have written the shot list from the client's answers. What do you do before the shoot?",
    "right": "Read it back and ask if they'd be happy with that",
    "wrong": [
     "Keep it private so the photos are a surprise",
     "Double the number of photos to be safe"
    ],
    "why": "When they say yes to the list, you both know exactly what success looks like."
   },
   {
    "id": "days",
    "q": "You think editing will take four days. What delivery time do you promise?",
    "right": "Seven days",
    "wrong": [
     "Four days",
     "Two days, to impress them"
    ],
    "why": "Promise a little more time than you need. Deliver on day five and you look like a hero instead of being late."
   },
   {
    "id": "more",
    "q": "Halfway through, the client asks for ten extra products that weren't agreed. What do you say?",
    "right": "\"Happy to! That's outside what we agreed, so let me send you an option\"",
    "wrong": [
     "\"No, that isn't in the scope\"",
     "\"Sure, I'll add them for nothing\""
    ],
    "why": "It stays friendly and still protects your time. Scope is the menu, and extras are extra."
   },
   {
    "id": "email",
    "q": "It is a free job for a friend. Do you still need something in writing?",
    "right": "Yes, a short email they reply to with \"agreed\"",
    "wrong": [
     "No, written agreements are only for paid work",
     "No, a phone call is enough"
    ],
    "why": "What, when, how many and how the photos may be used. It prevents nearly every misunderstanding, above all between friends."
   },
   {
    "id": "night",
    "q": "You get home tired after the shoot. What can't wait until morning?",
    "right": "Copying the files to two places",
    "wrong": [
     "Editing the best photo",
     "Sending the client a preview"
    ],
    "why": "Until there are copies, one broken card could lose the whole job."
   },
   {
    "id": "sizes",
    "q": "Which files do you hand over?",
    "right": "Large JPEGs for print and smaller ones for the web",
    "wrong": [
     "The RAW files only",
     "Screenshots of the edited photos"
    ],
    "why": "Two clearly named sizes mean the client can use them right away. The web size is about 2048 pixels on the long side."
   },
   {
    "id": "mistake",
    "q": "You realize you will miss the delivery date by a day. What is the best move?",
    "right": "Tell the client now, with a new date you can keep",
    "wrong": [
     "Wait to see if they notice",
     "Send half the photos without a word"
    ],
    "why": "Say it early, say what you'll do and then do it. Trust often ends up stronger."
   },
   {
    "id": "free",
    "q": "How should you treat working for free?",
    "right": "Set a limit and give each job a purpose",
    "wrong": [
     "Accept every free job for the exposure",
     "Never do it, not even once"
    ],
    "why": "About three practice jobs is plenty. Each should fill a portfolio gap, earn a testimonial or make a connection."
   }
  ]
 },
 {
  "id": "l5-p14",
  "shots": 12,
  "level": 5,
  "number": 14,
  "title": "Name Your Price",
  "tagline": "Turn your skills into three simple packages, with prices you can say out loud without blushing.",
  "time": "About 4 hours",
  "pdf": "guides/L5-P14_Name-Your-Price_Guide.pdf",
  "keep": 3,
  "editTask": "I have edited my samples and built a one-page price guide",
  "skills": [
   {
    "id": "number",
    "name": "Knowing your minimum",
    "redo": "the price builder"
   },
   {
    "id": "packages",
    "name": "Building clear packages",
    "redo": "the ten-second test on your price guide"
   },
   {
    "id": "rights",
    "name": "Explaining usage rights",
    "redo": "the license dial"
   },
   {
    "id": "say",
    "name": "Saying your price calmly",
    "redo": "the mirror test"
   }
  ],
  "niches": [
   "Automotive",
   "Portraits",
   "Events",
   "Real estate",
   "Product"
  ],
  "habit": "Give photography money its own bank account, and move your tax portion the day you are paid.",
  "terms": [
   {
    "t": "Overhead",
    "d": "Costs you pay even with no jobs, such as software, insurance and a website."
   },
   {
    "t": "License",
    "d": "Permission to use a photo in agreed ways while you still own it. Like renting out a house rather than selling it."
   },
   {
    "t": "Deposit",
    "d": "Part of the price, paid up front to hold the date."
   },
   {
    "t": "Anchor",
    "d": "A higher option that makes the middle one feel reasonable. The biggest popcorn at the movies."
   },
   {
    "t": "Net profit",
    "d": "What's left after business costs."
   }
  ],
  "quiz": [
   {
    "id": "hours",
    "q": "A client books a one-hour shoot. How many hours do you count when you work out your price?",
    "right": "Every hour the job takes, including editing, travel and messages",
    "wrong": [
     "One hour",
     "One hour, plus an hour for setting up"
    ],
    "why": "Shooting is the tip of the iceberg. Your log from earlier projects shows how long jobs really take."
   },
   {
    "id": "math",
    "q": "A job takes 5 hours at your goal of $20 an hour, with $10 parking and $10 overhead. What is it before any cushion?",
    "right": "$120",
    "wrong": [
     "$100",
     "$40"
    ],
    "why": "5 × $20 is $100 for your time, plus $10 and $10. These are made-up numbers to show the method, not a rate to charge."
   },
   {
    "id": "expensive",
    "q": "Someone says your price is too high for them. What do you offer?",
    "right": "A smaller package with less in it",
    "wrong": [
     "The same package for less",
     "Lower-quality editing"
    ],
    "why": "Reduce the work, not your worth. Every client should still get your best quality."
   },
   {
    "id": "differ",
    "q": "What should make your three packages different from each other?",
    "right": "How much they get and how they may use it",
    "wrong": [
     "How carefully you edit",
     "How quickly you answer their messages"
    ],
    "why": "Quality and good service go to everyone. Amount and use are easy to compare and fair to charge for."
   },
   {
    "id": "ad",
    "q": "A family wants a print for their hallway. A brand wants the same photo for a national ad. Why does the brand pay more?",
    "right": "Its license allows far wider use",
    "wrong": [
     "The file is larger",
     "Brands have bigger budgets, so you guess"
    ],
    "why": "The price follows the use: where, how long and how widely the photo appears."
   },
   {
    "id": "own",
    "q": "In the US, who usually owns the copyright in photos you shoot for a client?",
    "right": "You, unless you are an employee or signed it away",
    "wrong": [
     "The client, as soon as they pay",
     "Whoever owns the thing in the photo"
    ],
    "why": "Clients normally receive a license. Employment and work-made-for-hire agreements are exceptions, so read before you sign."
   },
   {
    "id": "silence",
    "q": "You say your price and the client goes quiet. What do you do?",
    "right": "Wait",
    "wrong": [
     "Offer a discount",
     "Explain why it costs so much"
    ],
    "why": "People need a moment to think. Practice saying the number and then stopping."
   },
   {
    "id": "deposit",
    "q": "Why ask for a deposit?",
    "right": "It holds the date and shows the booking is serious",
    "wrong": [
     "It replaces the written agreement",
     "It means no invoice is needed"
    ],
    "why": "You turn away other work for that date. You still need the agreement and the invoice."
   }
  ]
 },
 {
  "id": "l5-p15",
  "shots": 12,
  "level": 5,
  "number": 15,
  "title": "Open for Business",
  "tagline": "Build your storefront, tell the world, and invite your first paying client. You're ready.",
  "time": "About 5 hours, plus a four-week launch plan",
  "pdf": "guides/L5-P15_Open-for-Business_Guide.pdf",
  "keep": 5,
  "editTask": "I have cropped and exported my launch photos for each place they will appear",
  "skills": [
   {
    "id": "brand",
    "name": "Showing who you are",
    "redo": "Shots 1 to 3"
   },
   {
    "id": "page",
    "name": "Building a clear storefront",
    "redo": "the five-second test on your page"
   },
   {
    "id": "market",
    "name": "Starting real conversations",
    "redo": "five personal messages"
   },
   {
    "id": "basics",
    "name": "Business basics",
    "redo": "the launch checklist"
   }
  ],
  "niches": [
   "Brand",
   "Automotive",
   "Portraits"
  ],
  "habit": "Spend a Friday half hour: thank one person, follow up with two, share one photo, write one lesson.",
  "terms": [
   {
    "t": "Brand",
    "d": "What people remember and feel about you, like the way your favorite café makes you feel."
   },
   {
    "t": "Call to action",
    "d": "The one thing you want people to do next. A door with a clear \"Come in\" sign."
   },
   {
    "t": "Referral",
    "d": "A client who comes to you through another client."
   },
   {
    "t": "Sole proprietor",
    "d": "The simplest way to run a one-person business, with no separate legal company."
   },
   {
    "t": "LLC",
    "d": "A legal structure that can help separate business debts from your personal belongings."
   },
   {
    "t": "DBA",
    "d": "\"Doing business as\": registering a business name that isn't your own legal name."
   },
   {
    "t": "Alt text",
    "d": "A short description of a picture, read aloud by screen readers and used by search engines."
   }
  ],
  "quiz": [
   {
    "id": "looks",
    "q": "Plenty of people visit your page, but nobody gets in touch. What do you work on first?",
    "right": "Trust and a clearer contact button",
    "wrong": [
     "Posting twice as often",
     "Lowering every price"
    ],
    "why": "They already see you, so more visitors won't fix it. Find the weak link between looking and asking."
   },
   {
    "id": "button",
    "q": "How many main actions should your one-page site ask for?",
    "right": "One",
    "wrong": [
     "Three, so there is something for everyone",
     "None, so it doesn't feel pushy"
    ],
    "why": "A single clear next step is easy to follow. Every extra choice makes doing nothing more likely."
   },
   {
    "id": "first",
    "q": "Where will your first ten clients most likely come from?",
    "right": "People you know, and the people they know",
    "wrong": [
     "Paid ads",
     "Strangers searching the web"
    ],
    "why": "Start close, do excellent work and ask for introductions. Personal messages beat clever adverts."
   },
   {
    "id": "spend",
    "q": "You have a small launch budget. What comes before a new lens?",
    "right": "Registration, licenses and insurance",
    "wrong": [
     "A professional logo",
     "A second camera body"
    ],
    "why": "Spend first on what keeps you legal and safe. Let paid jobs buy the gear."
   },
   {
    "id": "ready",
    "q": "Your website isn't perfect, but your insurance and local license are sorted. Launch?",
    "right": "Yes, and improve it as you go",
    "wrong": [
     "No, wait until every page is finished",
     "No, wait until you have 50 photos"
    ],
    "why": "Start before it feels perfect. The legal and insurance items are the ones to finish first."
   },
   {
    "id": "review",
    "q": "You have no reviews yet. What do you put on your page?",
    "right": "Nothing invented: say you are newly open",
    "wrong": [
     "A few made-up ones until real ones arrive",
     "Reviews borrowed from another photographer"
    ],
    "why": "Fake reviews break trust, and they can break the law. Honesty attracts clients you'll enjoy working with."
   },
   {
    "id": "message",
    "q": "Which message to a local detailer is most likely to get a reply?",
    "right": "One that mentions their work and asks one easy question",
    "wrong": [
     "A price list sent to 50 shops at once",
     "A long story about your camera gear"
    ],
    "why": "Personal, short and useful works. Give them something simple to say yes to."
   },
   {
    "id": "no",
    "q": "A business says no to your offer. What does the guide suggest?",
    "right": "Thank them and check in politely in a few months",
    "wrong": [
     "Follow up every day until they agree",
     "Cross them off for good"
    ],
    "why": "A no usually means not now. Being pleasant about it keeps the door open."
   }
  ]
 }
];
