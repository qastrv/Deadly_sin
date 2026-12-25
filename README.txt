Inner Voice - Minimal Point-and-Click Visual Novel
==================================================

How to Run
----------
1. Unzip this folder.
2. Open index.html in any web browser.
   No server, installation, or internet connection required.

Images Folder
-------------
- images/room.png             -> Already included (16:9 white ceiling artwork).
- images/skull_head.png       -> Put your default Skull Head portrait here (transparent PNG works best).
                                 Used when all sins are 0, tied, or until a leading sin image is added.
- images/skull_pride.png      -> Optional: shown automatically when Pride strictly leads all sins.
- images/skull_greed.png      -> Optional: shown automatically when Greed strictly leads all sins.
- images/skull_lust.png       -> Optional: shown automatically when Lust strictly leads all sins.
- images/skull_envy.png       -> Optional: shown automatically when Envy strictly leads all sins.
- images/skull_gluttony.png   -> Optional: shown automatically when Gluttony strictly leads all sins.
- images/skull_wrath.png      -> Optional: shown automatically when Wrath strictly leads all sins.
- images/skull_sloth.png      -> Optional: shown automatically when Sloth strictly leads all sins.
- images/bedroom_ceiling.png  -> Put your own 16:9 bedroom ceiling artwork here.
                                 Shown automatically when the player wakes up from the blackout.
                                 (Uses a dark placeholder background until the image is added.)
- images/bedroom.png          -> Put your own 16:9 bedroom artwork here (bed, pillow, blanket, clock).
                                 Shown after clicking "Get up and explore" from the ceiling scene.
                                 (Uses a dark placeholder background until the image is added.)

Interactive Objects (Hidden - No Player Hints)
----------------------------------------------
There are no visible outlines, hover highlights, tooltips, or hand-cursor reveals.
The player explores and clicks around the white ceiling to discover:
- Overhead surgical lamp (main circle, ceiling mount, and articulated arm)
- Left and right square ceiling vents
- Steel ceiling pipes and the bottom junction box

Repeated Click Progression (Pipes, Junction Box & Vents)
--------------------------------------------------------
- After normal observations, clicking extra times gets a sarcastic reminder not to expect
  any new information.
- Clicking one more time replies: "Enough."
- Every click after that shows only "..." so the player moves on to inspect something else.

Overhead Lamp & Wake-Up Progression
-----------------------------------
- 1st click: Bright light observation.
- 2nd click: Soft buzz and bolted arm observation.
- 3rd click: "Still burning white. Blinking won't turn it off."
             Then Skull Head asks: "Would you like to close your eyes?"
- Every subsequent click on the lamp repeats that question until you close them.
- Choosing "Close your eyes" fades the screen to pure black.
  Skull Head then types "..." -> ".." -> "..." -> "What do you think about waking up?"
  with two buttons underneath: "Wake up" and "Keep sleeping".
- Choosing "Keep sleeping" makes Skull Head reply:
  "How lazy of you. I'm not even going to give you choices."
  and removes "Keep sleeping", leaving only the "Wake up" button.
- Clicking "Wake up" fades smoothly from black into images/bedroom_ceiling.png.

Bedroom Ceiling & Sin-Unlocked Choices
--------------------------------------
- Clicking anywhere on the bedroom ceiling triggers Skull Head's prompt:
  - Normal choice: "Get up and explore"
  - Special blue Sloth choice: "Go back to sleep"
    * Appears ONLY if you previously chose "Keep sleeping" AND Sloth is level 1 or higher.
    * Hidden completely if you chose "Wake up" immediately during the blackout.
- Choosing "Go back to sleep" silently adds Sloth +1 (now +2 in Z -> Sins),
  replies: "I think you need to get up. You can't run from your reality forever.",
  and forces you to continue with only "Get up and explore".
- Choosing "Get up and explore" fades smoothly into the bedroom scene (images/bedroom.png).

Bedroom Exploration Objects (Pillow, Blanket & Clock)
-----------------------------------------------------
Provisional invisible 16:9 hotspot zones (kept clear of the bottom dialogue box):
- Pillow  : x=10%, y=44%, w=26%, h=22%
- Blanket : x=36%, y=48%, w=36%, h=30%
- Clock   : x=75%, y=34%, w=16%, h=22%

Reactions depend on your hidden Sloth level / dominant skull:
- Pillow:
  * Normal skull: "I can't believe you were sleeping on this. It looks filthy."
  * Sloth dominant OR Sloth >= 2: "It might not look like the best thing, but it gets the job done for sleeping."
- Blanket:
  * Sloth < 2: "This barely keeps you warm."
  * Sloth >= 2: "It's fine—it does the job. Maybe not the most comfortable sleep, but you could still drift off."
- Clock:
  * First line: "It's late at night—11:00 PM."
  * Normal (Sloth < 1): "Isn't it too late to be waking up? Kind of strange, isn't it?"
  * Lazy (Sloth >= 1): "We still have a long night ahead of us. What do you say we go back to sleep?"
    - Blue button ("Go back to sleep"): silently adds Sloth +1 (once), replies
      "We'll go straight back to sleep right after we finish exploring.", then shows "Go explore".
    - White button ("Continue exploring"): no Sloth added; replies
      "What a shame... we could have gotten some more rest and sleep." 

Controls
--------
- Click the dialogue box once while text is typing to finish the line immediately.
- Click it again (when no buttons are shown) to hide the box so lower pipes are easy to click.
- Press Z on the keyboard (or tap the top-right menu button on touch devices) to open:
  Resume, Sins, Quick Save, Load Save, Export Save (.json), Import Save, Exit to Title.

Hidden Seven Sins System
------------------------
- The game secretly tracks all 7 sins in state.sins:
  Pride, Greed, Lust, Envy, Gluttony, Wrath, and Sloth (all start at 0).
- Increasing a sin shows NO notification during gameplay.
- The player can inspect the current counters only by pressing Z and selecting "Sins".
- Currently, Sloth increases (+1) from:
  1) "Keep sleeping" (blackout scene)
  2) "Go back to sleep" (bedroom ceiling scene, blue Sloth-unlocked choice)
  3) "Go back to sleep" (clock prompt in the bedroom scene, blue Sloth-unlocked choice)
- The Skull Head portrait automatically switches to the sin with the strictly highest
  score (falling back to images/skull_head.png on zeros, ties, or missing sin images).
- Each sin also has a theme color in SIN_DEFINITIONS for gated choice buttons:
  Pride (#9b6bcc), Greed (#d4a83b), Lust (#d15693), Envy (#45a86b),
  Gluttony (#d97c38), Wrath (#cc4646), Sloth (#2b7de9 - blue).
- To add a future sin-gated choice to any dialogue call in game.js:
  { label: "Fight back", sin: "wrath", minLevel: 1, onClick: () => { addSin("wrath", 1); } }
- To link any choice color to whichever sin is currently dominant, add:
  useDominantColor: true

Editing Lines
-------------
You can edit all dialogue lines and Sloth thresholds (PILLOW_SLOTH_THRESHOLD,
BLANKET_SLOTH_THRESHOLD, CLOCK_SLOTH_THRESHOLD) near the top of game.js.

Developer Alignment Mode (Optional)
-----------------------------------
Hotspots for room.png are already aligned with DEV_MODE = false.
To add hotspots later to bedroom_ceiling.png or adjust room.png:
1. Change DEV_MODE = false to DEV_MODE = true at the top of game.js.
2. Hold Shift and click anywhere on the stage with the browser Console open to log x/y %.
3. Add or update hotspot positions in game.js, then set DEV_MODE = false again.
