// Set DEV_MODE to true only while adjusting hotspot positions (shows dashed guides + Shift+Click coords)
const DEV_MODE = false;
const SAVE_KEY = "deadly_sin_save_v2";
const LANG_KEY = "deadly_sin_lang";
const AUDIO_SETTINGS_KEY = "deadly_sin_audio_settings";

if (DEV_MODE) document.body.classList.add("dev-mode");

// Image paths inside images/
const SKULL_HEAD_IMAGE = "images/skull_head.png";           // Default / neutral / tied Skull Head PNG
const BEDROOM_CEILING_IMAGE = "images/bedroom_ceiling.png"; // Add your 16:9 bedroom ceiling image here
const BEDROOM_IMAGE = "images/bedroom.png";                 // Add your 16:9 bedroom exploration image here
const BEDROOM_S2_IMAGE = "images/bedroom_s2.jpeg";          // Side 2: door, drawers, ramen
const DOOR_CLOSEUP_IMAGE = "images/door_closeup.png";       // Close-up of the door
const FULL_ROOM_IMAGE = "images/full_room.jpg";             // Narrow white asylum corridor with far white door
const WHITE_DOOR_CLOSEUP_IMAGE = "images/white_door_closeup.png"; // Close-up of the far white door

// Bilingual text table (EN = original, AR = witty/sarcastic Arabic adaptation)
const TEXT = {
  en: {
    pageTitle: "Deadly Sin",
    titleHeading: "Deadly Sin",
    btnStart: "New Game",
    btnTitleLoad: "Load Save",
    noticeHeading: "Before You Begin",
    noticeBody: "Your choices and decisions will shape the path of the game and the reactions around you. At times, clicking the same object or spot more than once can reveal different responses. For the full experience, explore freely. If you are playing on a laptop or computer, press Z at any time to open the menu and settings.",
    btnNoticeStart: "Begin",
    touchMenuAria: "Open menu",
    skullAlt: "Skull Head",
    menuHeading: "Menu",
    btnResume: "Resume",
    btnSins: "Sins",
    btnSettings: "Settings",
    settingsHeading: "Settings",
    labelMasterVolume: "Master Volume",
    labelSfxVolume: "Effects",
    labelAmbVolume: "Ambience",
    btnMuteAll: "Mute All",
    btnUnmuteAll: "Unmute",
    btnTestSound: "Test Sound",
    btnSave: "Quick Save",
    btnLoad: "Load Save",
    btnExport: "Export Save (.json)",
    labelImport: "Import Save",
    btnExit: "Exit to Title",
    sinsHeading: "Sins",
    btnSinsBack: "Back",

    // Status messages
    statusNoSaveBrowser: "No saved game found in this browser.",
    statusSaved: "Progress saved.",
    statusSaveError: "Could not save in this browser mode.",
    statusLoaded: "Save loaded.",
    statusNoSave: "No saved game found.",
    statusExported: "Save file downloaded.",
    statusInvalidSave: "Invalid or corrupted save file.",

    // Seven Deadly Sins
    sins: {
      pride: "Pride",
      greed: "Greed",
      lust: "Lust",
      envy: "Envy",
      gluttony: "Gluttony",
      wrath: "Wrath",
      sloth: "Sloth"
    },

    // Hotspot labels (DEV_MODE only)
    hotspots: {
      topPipe: "Top Pipe",
      leftPipe: "Left Pipe",
      rightPipe: "Right Pipe",
      bottomPipe: "Bottom Pipe",
      junctionBox: "Junction Box",
      leftVent: "Left Vent",
      rightVent: "Right Vent",
      lampMount: "Lamp Mount",
      lampArm: "Lamp Arm",
      lampElbow: "Lamp Elbow",
      overheadLamp: "Overhead Lamp",
      bedroomCeiling: "Bedroom Ceiling",
      pillow: "Pillow",
      blanket: "Blanket",
      clock: "Clock",
      drawer1: "Top Drawer",
      drawer2: "Middle Drawer",
      drawer3: "Bottom Drawer",
      door: "Door",
      ramen: "Ramen",
      peephole: "Peephole",
      doorknob: "Doorknob",
      keyhole: "Keyhole"
    },

    // Scene intro lines
    roomIntro: "White ceiling. Steady hum. Go ahead... look closely.",
    bedroomIntro: "A familiar ceiling. Quiet room. Maybe you're really back.",
    exploringBedroom: "You push the blanket aside and sit up. Time to look around and figure out what's going on.",
    alreadyExploring: "You're already up. Look around the room.",

    // Choices & shared buttons
    choiceContinue: "Continue",
    choiceCloseEyes: "Close your eyes",
    choiceKeepEyesOpen: "Keep them open",
    choiceWakeUp: "Wake up",
    choiceKeepSleeping: "Keep sleeping",
    choiceGetUpExplore: "Get up and explore",
    choiceGoBackToSleep: "Go back to sleep",
    choiceContinueExploring: "Continue exploring",
    choiceGoExplore: "Go explore",
    choiceNotNow: "Not now",

    // Lamp / closing eyes
    lamp1: "Bright enough to wash out every corner. Stare too long and your eyes stop trusting shapes.",
    lamp2: "It buzzes softly when you really listen. Someone bolted this arm tight into the frame above.",
    lamp3: "Still burning white. Blinking won't turn it off.",
    closeEyesQuestion: "Would you like to close your eyes?",
    keepEyesOpenReply: "Suit yourself. The light isn't going anywhere.",

    // Blackout / waking
    wakeUpLine: "What do you think about waking up?",
    lazyKeepSleepingLine: "How lazy of you. I'm not even going to give you choices.",

    // Bedroom ceiling
    bedroomChoiceLine: "Still staring at the ceiling. Are you getting up to look around, or going right back under?",
    bedroomChoiceLinePlain: "Still staring at the ceiling. Ready to get up and see what's going on in this room?",
    cantEscapeReality: "I think you need to get up. You can't run from your reality forever.",

    // Bedroom exploration objects
    pillowNormal: "I can't believe you were sleeping on this. It looks filthy.",
    pillowLazy: "It might not look like the best thing, but it gets the job done for sleeping.",
    blanketNormal: "This barely keeps you warm.",
    blanketLazy: "It's fine—it does the job. Maybe not the most comfortable sleep, but you could still drift off.",
    clockTime: "It's late at night—11:00 PM.",
    clockNormal: "Isn't it too late to be waking up? Kind of strange, isn't it?",
    clockLazyPrompt: "We still have a long night ahead of us. What do you say we go back to sleep?",
    clockAfterSleep: "We'll go straight back to sleep right after we finish exploring.",
    clockDisappointed: "What a shame... we could have gotten some more rest and sleep.",

    // Vents
    ventBoth: "Both vents pull cold air at the exact same speed. Nothing moves behind the slats—just dust.",
    ventFirst: "A square steel vent. Cold air drops straight down onto your face, smelling like nothing at all.",
    ventExtra1: "Same steady draft. Screws are clean and untouched from this side.",
    ventExtra2: "Tap it all you like. Don't expect me to teach you anything new about a vent.",
    ventExtra3: "Enough.",

    // Pipes & junction box
    box1: "A sealed junction box feeding the frame. No label, no switch—just flat painted steel.",
    box2: "Still sealed shut. Whatever runs through those conduits wasn't meant for you to touch.",
    box3: "Still staring at it? Don't expect me to give you any new information—it isn't opening.",
    box4: "Enough.",

    pipe1: "Cold steel pipes boxed right around the light. Clean joints, no leaks, zero rust.",
    pipe2: "They keep the ceiling looking neat. Follow them long enough and they only lead back to themselves.",
    pipe4: "Oh, keep poking them. Don't expect me to hand you any new information—they're just pipes.",
    pipe5: "Enough.",

    // Inventory / Pocket UI
    bagLabel: "Pocket",
    bagHeading: "Pocket",
    bagEmpty: "Your pocket is empty.",
    bagClose: "Close",
    itemBedroomKey: "Bedroom Key",
    itemBedroomKeyDesc: "An ordinary key. It likely unlocks the bedroom door.",
    itemBlackPhoto: "Photo",
    itemBlackPhotoDesc: "A completely black photograph. Nothing is visible—as if someone captured it in absolute darkness.",

    // Bedroom Side 2 (bedroom_s2)
    bedroomS2Intro: "The far side of the room. A closed door, a wooden dresser, and a bowl of ramen.",
    drawer1FoundKey: "You open the top drawer and find a key. (Placed in your pocket.)",
    drawer1Empty: "Nothing else inside. You already took the key.",
    drawer2Empty: "Completely empty—nothing but a thin layer of dust.",
    drawer3FoundPhoto: "You open the bottom drawer and find a dark photograph. (Placed in your pocket.)",
    drawer3Empty: "Nothing left inside. You already took the photo.",
    doorConfirm: "Are you sure you want to approach the door, or would you rather keep exploring the room?",
    choiceYes: "Yes",
    choiceNo: "No",
    doorStay: "Very well. Take your time examining the room.",
    doorLocked: "It is locked. You will need a key.",
    doorUnlocked: "The key turns cleanly in the lock.",
    ramenLazy: "How remarkably lazy of you—settling for instant ramen simply because cooking a real meal felt like too much effort.",
    ramenNormal: "It is not much, but food is better than nothing.",
    ramenAsk: "What do you think of this bowl of noodles?",
    ramenChoiceFine: "It's fine, not bad.",
    ramenChoicePride: "This must be someone else's food—it's beneath me.",
    ramenReplyFine: "That's what I figured… simple is enough sometimes.",
    ramenReplyPride: "Quite the ego… though perhaps you're right about one thing: no one leaves a bowl like that sitting out for nothing.",

    // Door close-up scene (door_closeup)
    sceneBack: "Back",
    doorCloseupIntro: "You stand inches away from the door. Nothing else remains in sight.",
    peepholeDark: "You peer through the peephole, hoping to glimpse something beyond—yet there is nothing but impenetrable darkness.",
    doorknobLocked: "The handle refuses to turn. You must unlock the door first.",
    choiceKickDoor: "Kick the door",
    choiceKickDoorAgain: "Kick the door again",
    choiceStop: "Stop",
    doorKick1: "You kick the door violently; the thud echoes through the room… yet it refuses to give way.",
    doorKick2: "It's no use… this door won't budge without unlocking it. It seems shut tight.",
    doorknobEerieAsk: "A strange unease creeps over you, as though something deep within warns you not to open this door. Are you certain you wish to open it?",
    doorknobOpen: "You slowly turn the handle… and the door begins to swing open into the dark.",
    keyholeAsk: "Do you wish to use the key here?",
    keyholeNoKey: "It is securely locked. You need a key to open it.",
    keyholeAlreadyOpen: "The lock is already undone. All that remains is to turn the handle and step outside.",
    keyholeRefuse: "Truly? Why step up to a locked door only to refuse opening it?",
    keyholeUnlocked: "The lock yields with a quiet click—just as expected. Now all that remains is to turn the handle and step outside.",

    // Blackout unknown voice & return to the white room
    unknownSpeaker: "Unknown",
    unknownSorry1: "I'm sorry.",
    unknownSorry2: "I'm sorry.",
    unknownSorry3: "I'm so sorry.",
    unknownDidntMean: "...I didn't mean to.",
    roomReturnSkull: "Unfortunately… I thought all of that was just a dream, and that we had finally returned to reality. It turns out the opposite is true… this is our reality now.",
    roomReturnWrath1: "FAAAAAAACK!!",
    roomReturnWrath2: "I don't know what the fuck is happening, but I'm getting sick of this mess between reality and fantasy… I can't even tell what's real anymore.",
    unknownFinalLine: "You're finally awake… There's no need to worry, we'll be done soon. Just be ready for the next stage.",
    roomReturnPride: "Thank God that room and everything in it was just a dream. I couldn't possibly imagine living in a place that miserable.",

    // Skull Head urging player to find the source of the unknown voice
    findVoiceNeutral: "Let's get up and find where that voice came from.",
    findVoicePride: "No one gets to speak to me like that. Get up—we're finding the source of that voice and putting an end to it.",
    findVoiceWrath: "Who the hell does this bastard think he is? Get up right now—we're hunting down that damn voice!",
    findVoiceSloth: "Ugh… I really don't have the energy for this, but we won't get any peace until we know who's talking. Let's get up and find that voice.",

    // Full room (white asylum corridor) & white door close-up
    fullRoomWall: "Just walls.",
    fullRoomCeiling: "Just a ceiling.",
    whiteDoorCloseupIntro: "A cold white door… a small glass window and a quiet handle.",
    whiteDoorWindow: "I can't see anything… just pure darkness on the other side.",
    whiteDoorHandleAskNeutral: "Should I open the door?",
    whiteDoorHandleOpenNeutral: "…Let's see.",
    whiteDoorHandleRefuseNeutral: "Not yet.",
    whiteDoorHandleAskPride: "Do you think I'd hesitate in front of a pathetic door like this? Should I open it and see who's hiding behind it?",
    whiteDoorHandleOpenPride: "Finally… let's see who dared challenge me.",
    whiteDoorHandleRefusePride: "Fine. I'll give them a few more seconds… before I open this door.",
    whiteDoorHandleAskWrath: "I'll rip this door off its hinges if I have to. Should I open it right now?",
    whiteDoorHandleOpenWrath: "Get ready… whoever the hell is behind this door!",
    whiteDoorHandleRefuseWrath: "Damn it… fine, I'll hold back for one more second.",
    whiteDoorHandleAskSloth: "Everything feels so heavy… should I really open this door, or just stay here a little longer?",
    whiteDoorHandleOpenSloth: "Alright… let's just open it and get this over with.",
    whiteDoorHandleRefuseSloth: "That's easier… I'll just wait a bit.",

    // Sin-specific secondary reactions (Ramen, Pillow, Blanket, Door)
    navToBedAria: "Go to bed side",
    navToDoorAria: "Go to door side",

    ramenSloth1: "Just a bowl of ramen.",
    ramenSloth2: "I don't even have the energy to think about it… just noodles.",
    ramenPride1: "What pathetic food.",
    ramenPride2: "I still wonder how anyone dares call this a meal.",
    ramenWrath1: "Just a stupid bowl.",
    ramenWrath2: "I'm sick of staring at this pathetic bowl.",

    pillowPride1: "Disgusting… there is no way I slept on something like this.",
    pillowPride2: "This is completely beneath me.",
    pillowWrath1: "Just a filthy, irritating pillow.",
    pillowWrath2: "I wish I could tear it apart.",
    pillowSloth2: "Whatever… it still holds a head up.",

    blanketPride1: "This bed is disgusting… I could never have slept on something like this.",
    blanketPride2: "I deserve bedding worthy of me, not this wreck.",
    blanketWrath1: "Just a dirty bed.",
    blanketWrath2: "Just looking at this bed gets on my nerves.",
    blanketSloth2: "Honestly, good enough to fall right back asleep.",

    doorKick1Wrath: "Fuck, let me try again.",
    doorKick2Wrath: "Fuck this door. I'm done.",
    keyholeUnlockedWrath: "Finally, I can open this damn door.",

    ellipsis: "..."
  },

  ar: {
    pageTitle: "Deadly Sin",
    titleHeading: "Deadly Sin",
    btnStart: "بداية جديدة",
    btnTitleLoad: "كمّل من آخر حفظ",
    noticeHeading: "قبل أن تبدأ",
    noticeBody: "قراراتك وخياراتك ستؤثر على مسار اللعبة وتُشكّل ردّات الفعل من حولك. في بعض الأحيان يمكنك الضغط على نفس المكان أو الشيء أكثر من مرة لتحصل على ردود مختلفة. لتخوض تجربة كاملة، استكشف كل شيء بحرية. إذا كنت تلعب على اللابتوب أو الكمبيوتر، اضغط حرف Z في أي وقت لفتح القائمة والإعدادات.",
    btnNoticeStart: "ابدأ",
    touchMenuAria: "افتح القائمة",
    skullAlt: "الجمجمة",
    menuHeading: "القائمة",
    btnResume: "رجّعني للعب",
    btnSins: "الخطايا",
    btnSettings: "الإعدادات",
    settingsHeading: "الإعدادات",
    labelMasterVolume: "الصوت الرئيسي",
    labelSfxVolume: "المؤثرات",
    labelAmbVolume: "صوت الجو",
    btnMuteAll: "كتم الكل",
    btnUnmuteAll: "إلغاء الكتم",
    btnTestSound: "تجربة الصوت",
    btnSave: "حفظ سريع",
    btnLoad: "استرجاع حفظ",
    btnExport: "تصدير الحفظ (.json)",
    labelImport: "استيراد حفظ",
    btnExit: "اطلع للرئيسية",
    sinsHeading: "الخطايا",
    btnSinsBack: "رجوع",

    // Status messages
    statusNoSaveBrowser: "ما فيه حفظ هنا… يعني بتبدأ من الصفر يا وحش.",
    statusSaved: "تم الحفظ. لا تضيعها عاد.",
    statusSaveError: "المتصفح رافض يحفظ… شغل عناد.",
    statusLoaded: "رجعناك محل ما وقفت.",
    statusNoSave: "ما لقينا أي حفظ أصلاً.",
    statusExported: "نزل ملف الحفظ عندك.",
    statusInvalidSave: "الملف ذا خربان أو مو حق اللعبة أصلاً.",

    // Seven Deadly Sins
    sins: {
      pride: "الكبرياء",
      greed: "الجشع",
      lust: "الشهوة",
      envy: "الحسد",
      gluttony: "الشراهة",
      wrath: "الغضب",
      sloth: "الكسل"
    },

    // Hotspot labels (DEV_MODE only)
    hotspots: {
      topPipe: "ماسورة فوق",
      leftPipe: "ماسورة يسار",
      rightPipe: "ماسورة يمين",
      bottomPipe: "ماسورة تحت",
      junctionBox: "علبة التوصيلات",
      leftVent: "تهوية يسار",
      rightVent: "تهوية يمين",
      lampMount: "قاعدة اللمبة",
      lampArm: "ذراع اللمبة",
      lampElbow: "مفصل اللمبة",
      overheadLamp: "لمبة السقف",
      bedroomCeiling: "سقف الغرفة",
      pillow: "المخدة",
      blanket: "البطانية",
      clock: "الساعة",
      drawer1: "الدرج الأول",
      drawer2: "الدرج الثاني",
      drawer3: "الدرج الثالث",
      door: "الباب",
      ramen: "الرامن",
      peephole: "العين السحرية",
      doorknob: "الحديدة",
      keyhole: "القفل"
    },

    // Scene intro lines
    roomIntro: "سقف أبيض، وزنة خفيف. خذ راحتك… وافتح عيونك زين.",
    bedroomIntro: "سقف تعرفه زين. غرفة هادية. يمكن صدق رجعت.",
    exploringBedroom: "تشيل البطانية وتقعد. جاء وقت تتلفت حولك وتفهم وش اللي صاير.",
    alreadyExploring: "ترى قمت خلاص. لف وتفقد الغرفة.",

    // Choices & shared buttons
    choiceContinue: "كمّل",
    choiceCloseEyes: "غمّض عيونك",
    choiceKeepEyesOpen: "خلّها مفتوحة",
    choiceWakeUp: "صحصح",
    choiceKeepSleeping: "كمّل نوم",
    choiceGetUpExplore: "قم وتفقد الغرفة",
    choiceGoBackToSleep: "ارجع نام",
    choiceContinueExploring: "كمّل تفتيش",
    choiceGoExplore: "يلا نتفقد",
    choiceNotNow: "ليس الآن",

    // Lamp / closing eyes
    lamp1: "نور يعمي العين ويمسح الزوايا. لو تطالع فيه زيادة بتبدأ تشك حتى في نظرك.",
    lamp2: "لو تدقق تسمع لها ونة خفيفة… واحد شادّ هالذراع فوق كأنه خايف السقف ‏يطيح.",
    lamp3: "لسه شغالة وتفقع العين. ترى الرمش ما يطفيها، لا تشدها.",
    closeEyesQuestion: "وش رأيك… تغمّض عيونك شوي وتريّح؟",
    keepEyesOpenReply: "على راحتك يا عنيد. النور مو رايح مكان.",

    // Blackout / waking
    wakeUpLine: "وش رأيك… تقوم تصحى ولا ناوي تطوّلها؟",
    lazyKeepSleepingLine: "يا كسول… خلاص حتى خيارات ما عاد لك، استاهل.",

    // Bedroom ceiling
    bedroomChoiceLine: "لسه مثبت عينك بالسقف؟ بتقوم تتفقد الغرفة ولا بترجع تندس تحت البطانية؟",
    bedroomChoiceLinePlain: "لسه تتأمل السقف كأنه لوحة فنية؟ جاهز تقوم وتشوف وش السالفة؟",
    cantEscapeReality: "أشوف إنك تقوم أحسن لك. مو معقول بتهرب من واقعك طول العمر يا بطل.",

    // Bedroom exploration objects
    pillowNormal: "مو مصدق إنك كنت نايم عليها… هذي تحتاج غسيل بموية نار.",
    pillowLazy: "يمكن شكلها لك عليه، بس بصراحة؟ تؤدي الغرض وتنومك زي العسل.",
    blanketNormal: "هذي يا دوب تغطي نية… ما تدفي شي.",
    blanketLazy: "ماشية أمورها… مو أفخم نومة بالعالم، بس تقدر تسحب عليها وتمشي الليلة.",
    clockTime: "الوقت متأخر بالليل… الساعة 11:00.",
    clockNormal: "مو كأن الساعة متأخرة على الصحيان؟ الوضع فيه إنّ، صح؟",
    clockLazyPrompt: "الليل لسه طويل قدامنا… وش رأيك نسحبها ونرجع ننام؟",
    clockAfterSleep: "أول ما نخلص لفة بنرجع على السرير مباشرة، اتفاق.",
    clockDisappointed: "خسارة والله… كنا نقدر نكمّلها ونأخذ لنا غفوة محترمة.",

    // Vents
    ventBoth: "الاثنتين يشفطون هواء بارد بنفس السرعة. وما فيه شي وراها غير غبار… لا تسوي فيها محقق.",
    ventFirst: "فتحة تهوية مربعة من حديد. هوا بارد ينزل بوجهك مباشرة، وريحته… ولا شي، كأنه فاضي من الحياة.",
    ventExtra1: "نفس الهواء، ونفس المسامير. محد لمسها… وحتى هي ما عندها جديد.",
    ventExtra2: "طق فيها لين بكره. يعني متوقع أعطيك محاضرة في هندسة التكييف؟",
    ventExtra3: "خلاص عاد.",

    // Pipes & junction box
    box1: "علبة توصيلات مقفلة على الآخر. لا اسم ولا مفتاح… بس حديد مصبوغ يختبر صبرك.",
    box2: "لسه مقفلة. واضح إن اللي داخلها مو حقك… خلك عاقل.",
    box3: "لسه تطالعها بنظرة الأمل؟ ترى لو تطالعها للصبح ما بتفتح، لا تتوقع مني سر جديد.",
    box4: "خلاص، قفلنا السالفة.",

    pipe1: "مواسير حديد باردة محاوطة النور. شغل نظيف، لا تهريب ولا صدأ….",
    pipe2: "مرتبة السقف على الأقل. بس لو تتبعها كثير بتلقاها تدور على نفسها… زي قراراتك.",
    pipe4: "إيه كمّل تنغز فيها، يمكن تطلع لك كنز. يا ابن الحلال هذي مواسير، ما عندي لك معلومة جديدة.",
    pipe5: "يكفي عاد.",

    // Inventory / Pocket UI
    bagLabel: "الجيب",
    bagHeading: "الجيب",
    bagEmpty: "جيبك فارغ حالياً.",
    bagClose: "إغلاق",
    itemBedroomKey: "مفتاح",
    itemBedroomKeyDesc: "مجرد مفتاح عادي… يبدو أنه يفتح باب هذه الغرفة.",
    itemBlackPhoto: "صورة",
    itemBlackPhotoDesc: "صورة حالكة السواد لا يظهر فيها شيء، كأن أحدهم التقطها وسط عتمة مطبقة.",

    // Bedroom Side 2 (bedroom_s2)
    bedroomS2Intro: "الجانب الآخر من الغرفة. باب مغلق، وخزانة أدراج خشبية، وطبق من الرامن.",
    drawer1FoundKey: "تفتح الدرج العلوي فتعثر على مفتاح. (وُضع في جيبك.)",
    drawer1Empty: "لم يبقَ فيه شيء؛ فقد أخذت المفتاح بالفعل.",
    drawer2Empty: "فارغ تماماً… لا أثر لأي شيء بداخله.",
    drawer3FoundPhoto: "تفتح الدرج السفلي فتعثر على صورة مظلمة. (وُضعت في جيبك.)",
    drawer3Empty: "لم يبقَ فيه شيء؛ فقد أخذت الصورة بالفعل.",
    doorConfirm: "هل أنت متأكد من أنك تريد تفقد الباب، أم تفضّل مواصلة استكشاف الغرفة؟",
    choiceYes: "نعم",
    choiceNo: "لا",
    doorStay: "كما تشاء… خذ وقتك في تفقد أرجاء الغرفة.",
    doorLocked: "الباب مغلق بإحكام. يبدو أنك بحاجة إلى مفتاح.",
    doorUnlocked: "يستقر المفتاح داخل القفل ويدور بسلاسة.",
    ramenLazy: "يا لك من كسول… اكتفيت بإعداد الرامن لأنك لم تشأ أن تبذل جهداً لطهو وجبة مفيدة حقاً.",
    ramenNormal: "ليست وجبة فاخرة، لكن أي طعام أفضل من لا شيء.",
    ramenAsk: "ما رأيك بصحن النودلز هذا؟",
    ramenChoiceFine: "جيد، لا بأس به.",
    ramenChoicePride: "لا بد أنه طعام شخص آخر، هذا ليس من مستواي.",
    ramenReplyFine: "هذا ما توقعته… البساطة تكفي أحياناً.",
    ramenReplyPride: "يا له من كبرياء… لكن ربما أنت محق في أمر واحد؛ لا أحد يترك طبقاً كهذا عبثاً.",

    // Door close-up scene (door_closeup)
    sceneBack: "عودة",
    doorCloseupIntro: "تقف الآن أمام الباب مباشرة… ولم يعد في مجال بصرك سواه.",
    peepholeDark: "تحاول النظر عبر العين السحرية، غير أن الظلام الدامس يبتلع كل شيء ولا يُظهر أي ملمح.",
    doorknobLocked: "يأبى المقبض أن يستجيب… لا بد من فتح القفل أولاً.",
    choiceKickDoor: "اركل الباب",
    choiceKickDoorAgain: "اركل الباب مجدداً",
    choiceStop: "توقف",
    doorKick1: "تركُل الباب بعنف، فيرتدّ صدى الضربة في أرجاء المكان… لكنه لم يتحرك قيد أنملة.",
    doorKick2: "لا جدوى من ذلك… لن يتزحزح هذا الباب من مكانه دون فتح القفل، يبدو موصداً بإحكام.",
    doorknobEerieAsk: "ينتابك شعور غريب، كأن شيئاً ما في داخلك ينذرك بألا تفتح هذا الباب. هل أنت متأكد من فتحه؟",
    doorknobOpen: "تدير المقبض ببطء… ويبدأ الباب بالانفتاح على الظلمة.",
    keyholeAsk: "هل تريد استخدام المفتاح هنا؟",
    keyholeNoKey: "القفل موصد بإحكام… وتحتاج إلى مفتاح لفتحه.",
    keyholeAlreadyOpen: "لقد فُتح القفل بالفعل. لم يبقَ سوى إدارة المقبض والمغادرة.",
    keyholeRefuse: "أجادٌّ أنت؟ ما جدوى الاقتراب من الباب إن كنت لا ترغب في فتحه؟",
    keyholeUnlocked: "انفتح القفل كما كان متوقعاً. لم يبقَ أمامك الآن سوى إدارة المقبض والخروج من هنا.",

    // Blackout unknown voice & return to the white room
    unknownSpeaker: "مجهول",
    unknownSorry1: "أنا آسف.",
    unknownSorry2: "أنا آسف.",
    unknownSorry3: "أنا جداً آسف.",
    unknownDidntMean: "...لم يكن قصدي.",
    roomReturnSkull: "للأسف… كنت أظن أن هذا مجرد حلم وأننا عدنا إلى الواقع، ولكن اتضح أن العكس هو الصحيح… هذا هو واقعنا الآن.",
    roomReturnWrath1: "تبّاااااً!!",
    roomReturnWrath2: "لا أدري ما الذي يجري هنا بحق السماء، لكني ضقت ذرعاً بهذا التخبّط بين الحقيقة والوهم… لم أعد أعرف ما هو الواقع وما هو الحلم!",
    unknownFinalLine: "أخيراً استيقظت… لا داعي للقلق، سوف ننتهي قريباً. كن مستعداً للمرحلة القادمة فقط.",
    roomReturnPride: "الحمد لله أن تلك الغرفة وكل ما فيها كانت مجرد حلم. لا أستطيع تخيّل أن أعيش في مكانٍ بائس كهذا.",

    // Skull Head urging player to find the source of the unknown voice
    findVoiceNeutral: "خلينا نقوم نبحث عن مصدر هذا الصوت.",
    findVoicePride: "مستحيل أن أسمح لأحدٍ أن يتحدث معي بهذه الطريقة. انهض حالاً… لنبحث عن مصدر هذا الصوت ونضع له حداً.",
    findVoiceWrath: "من يظن نفسه هذا الوغد؟ انهض فوراً… لنبحث عن مصدر هذا الصوت اللعين!",
    findVoiceSloth: "آه… ما لي حيل، بس يبدو أننا لن نرتاح قبل أن نعرف من يتكلم. خلينا نقوم نبحث عن مصدر هذا الصوت.",

    // Full room (white asylum corridor) & white door close-up
    fullRoomWall: "مجرد جدران.",
    fullRoomCeiling: "مجرد سقف.",
    whiteDoorCloseupIntro: "باب أبيض بارد… نافذة زجاجية صغيرة ومقبض صامت.",
    whiteDoorWindow: "لا أستطيع رؤية شيء… مجرد سوادٍ تام في الجهة الأخرى.",
    whiteDoorHandleAskNeutral: "هل أفتح الباب؟",
    whiteDoorHandleOpenNeutral: "…لنجرّب.",
    whiteDoorHandleRefuseNeutral: "ليس الآن.",
    whiteDoorHandleAskPride: "أتظن أنني سأتردد أمام بابٍ تافه كهذا؟ هل أفتحه الآن وأرى من يختبئ خلفه؟",
    whiteDoorHandleOpenPride: "أخيراً… لنرَ من تجرأ على تحدّيّ.",
    whiteDoorHandleRefusePride: "حسناً، سأمنحه بضع ثوانٍ أخرى… قبل أن أفتح هذا الباب.",
    whiteDoorHandleAskWrath: "سأحطم هذا الباب إن لم يُفتح! هل أفتحه الآن؟",
    whiteDoorHandleOpenWrath: "استعد… أياً كنت خلف هذا الباب!",
    whiteDoorHandleRefuseWrath: "تباً… حسناً، سأتمالك نفسي لحظة أخرى فقط.",
    whiteDoorHandleAskSloth: "أشعر بثقلٍ شديد… هل أفتح هذا الباب حقاً؟ أم أبقى هنا قليلاً؟",
    whiteDoorHandleOpenSloth: "حسناً… فلنفتح الباب وننهِ هذا الأمر.",
    whiteDoorHandleRefuseSloth: "مريح أكثر هكذا… سأنتظر قليلاً.",

    // Sin-specific secondary reactions (Ramen, Pillow, Blanket, Door)
    navToBedAria: "العودة إلى جهة السرير",
    navToDoorAria: "الانتقال إلى جهة الباب",

    ramenSloth1: "مجرد صحن رامن.",
    ramenSloth2: "لا طاقة لدي حتى للحديث عنه… مجرد نودلز.",
    ramenPride1: "يا له من طعام رديء.",
    ramenPride2: "ما زلت أتساءل كيف يجرؤ أحد على تسمية هذا وجبة.",
    ramenWrath1: "مجرد صحن غبي.",
    ramenWrath2: "سئمت من النظر إلى هذا الطبق التافه.",

    pillowPride1: "مقزز… مستحيل أن أكون قد نمت على شيء كهذا.",
    pillowPride2: "هذا لا يليق بي إطلاقاً.",
    pillowWrath1: "مجرد وسادة قذرة ومستفزة.",
    pillowWrath2: "أتمنى لو أستطيع تمزيقها.",
    pillowSloth2: "لا يهم… تكفي لوضع الرأس والنوم.",

    blanketPride1: "هذا السرير مقزز… مستحيل أن أكون نمت على شيء كهذا.",
    blanketPride2: "أستحق فراشاً يليق بمقامي، لا هذا الحطام.",
    blanketWrath1: "مجرد سرير متسخ.",
    blanketWrath2: "منظر هذا الفراش يثير أعصابي.",
    blanketSloth2: "بصراحة… يفي بالغرض للعودة إلى النوم.",

    doorKick1Wrath: "تبّاً… دعني أحاول مرة أخرى!",
    doorKick2Wrath: "سحقاً لهذا الباب… لقد نفد صبري!",
    keyholeUnlockedWrath: "أخيراً سأتمكن من فتح هذا الباب اللعين.",

    ellipsis: "..."
  }
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
}

let currentLang = getInitialLang();

function t(key) {
  return TEXT[currentLang]?.[key] ?? TEXT.en[key] ?? "";
}

function getSinLabel(sinKey) {
  return TEXT[currentLang]?.sins?.[sinKey] ?? TEXT.en.sins[sinKey] ?? sinKey;
}

function getHotspotLabel(labelKey) {
  return TEXT[currentLang]?.hotspots?.[labelKey] ?? TEXT.en.hotspots[labelKey] ?? labelKey;
}

// Hidden Seven Deadly Sins registry (in display order for the Z -> Sins menu)
// Each sin defines:
// - skullImage: automatically shown when that sin strictly leads all others (falls back to skull_head.png)
// - color: theme color for special sin-unlocked dialogue choices (e.g. Sloth = blue)
const SIN_DEFINITIONS = [
  { key: "pride",    skullImage: "images/skull_pride.png",    color: "#9b6bcc" },
  { key: "greed",    skullImage: "images/skull_greed.png",    color: "#d4a83b" },
  { key: "lust",     skullImage: "images/skull_lust.png",     color: "#d15693" },
  { key: "envy",     skullImage: "images/skull_envy.png",     color: "#45a86b" },
  { key: "gluttony", skullImage: "images/skull_gluttony.png", color: "#d97c38" },
  { key: "wrath",    skullImage: "images/skull_wrath.png",    color: "#cc4646" },
  { key: "sloth",    skullImage: "images/skull_sloth.png",    color: "#2b7de9" }
];

// Sin thresholds for bedroom object reactions
const PILLOW_SLOTH_THRESHOLD = 2;  // Lazy line if Sloth is dominant skull OR Sloth >= 2
const BLANKET_SLOTH_THRESHOLD = 2; // Lazy line if Sloth >= 2
const CLOCK_SLOTH_THRESHOLD = 1;   // Lazy prompt if Sloth >= 1
const RAMEN_SLOTH_THRESHOLD = 2;   // Lazy line on ramen if Sloth >= 2

// Inventory item definitions
const ITEM_DEFINITIONS = {
  bedroom_key: {
    nameKey: "itemBedroomKey",
    descKey: "itemBedroomKeyDesc"
  },
  black_photo: {
    nameKey: "itemBlackPhoto",
    descKey: "itemBlackPhotoDesc"
  }
};

// Hidden interactive areas aligned to the 16:9 ceiling artwork (images/room.png)
// No visible boxes, no hover glow, and default cursor so the player must search manually.
const scenes = {
  room: {
    bg: "images/room.png",
    fallbackBg: "#e6eaec",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "", // Leave blank to show only the Skull Head image, or set e.g. "Skull Head"
    introKey: "roomIntro",
    hotspots: [
      // --- Pipes (steel conduit frame + bottom junction box) ---
      {
        labelKey: "topPipe",
        x: 24.0, y: 9.6, w: 52.0, h: 3.4,
        onClick: () => inspectPipes("frame")
      },
      {
        labelKey: "leftPipe",
        x: 23.6, y: 10.0, w: 3.0, h: 82.0,
        onClick: () => inspectPipes("frame")
      },
      {
        labelKey: "rightPipe",
        x: 73.4, y: 10.0, w: 3.0, h: 82.0,
        onClick: () => inspectPipes("frame")
      },
      {
        labelKey: "bottomPipe",
        x: 24.0, y: 88.6, w: 52.0, h: 3.4,
        onClick: () => inspectPipes("frame")
      },
      {
        labelKey: "junctionBox",
        x: 39.2, y: 87.6, w: 4.4, h: 10.0,
        onClick: () => inspectPipes("box")
      },

      // --- Ceiling Vents (left & right square grilles) ---
      {
        labelKey: "leftVent",
        x: 7.5, y: 37.0, w: 12.5, h: 26.0,
        onClick: () => inspectVent("left")
      },
      {
        labelKey: "rightVent",
        x: 80.0, y: 37.0, w: 12.5, h: 26.0,
        onClick: () => inspectVent("right")
      },

      // --- Overhead Surgical Lamp (mount, articulated arm, main circular light) ---
      {
        labelKey: "lampMount",
        x: 45.2, y: 4.5, w: 9.8, h: 14.5, shape: "circle",
        onClick: () => inspectLamp()
      },
      {
        labelKey: "lampArm",
        x: 52.0, y: 15.0, w: 12.5, h: 8.5,
        onClick: () => inspectLamp()
      },
      {
        labelKey: "lampElbow",
        x: 58.0, y: 21.5, w: 7.5, h: 12.5,
        onClick: () => inspectLamp()
      },
      {
        labelKey: "overheadLamp",
        x: 37.0, y: 29.0, w: 26.5, h: 43.5, shape: "circle",
        onClick: () => inspectLamp()
      }
    ]
  },

  blackout: {
    bg: "",
    fallbackBg: "#000000",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "",
    hotspots: []
  },

  // Waking scene after blackout — loads images/bedroom_ceiling.png
  bedroom_ceiling: {
    bg: BEDROOM_CEILING_IMAGE,
    fallbackBg: "#1d212b",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "bedroomIntro",
    hotspots: [
      {
        labelKey: "bedroomCeiling",
        x: 0.0, y: 0.0, w: 100.0, h: 100.0,
        onClick: () => inspectBedroomCeiling()
      }
    ]
  },

  // Bedroom exploration scene after choosing "Get up and explore" — loads images/bedroom.png
  bedroom: {
    bg: BEDROOM_IMAGE,
    fallbackBg: "#181c26",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "exploringBedroom",
    hotspots: [
      {
        labelKey: "pillow",
        polygon: [
          [35.8, 22.8], [42.0, 25.0], [48.5, 27.6], [52.5, 27.6],
          [58.0, 29.0], [61.5, 31.8], [64.1, 32.8], [62.2, 40.5],
          [59.6, 47.0], [56.0, 55.2], [52.7, 59.8], [46.5, 55.5],
          [41.0, 52.8], [35.5, 50.8], [31.2, 49.4], [26.1, 46.5],
          [28.0, 41.2], [31.0, 35.5], [33.8, 28.5]
        ],
        onClick: () => inspectPillow()
      },
      {
        labelKey: "blanket",
        polygon: [
          [0.0, 48.0], [6.0, 47.6], [12.5, 47.4], [17.5, 48.5],
          [23.0, 50.5], [27.5, 51.8], [31.0, 55.0], [35.0, 59.2],
          [39.0, 61.5], [44.5, 63.5], [48.0, 67.8], [50.8, 70.5],
          [52.0, 76.0], [52.7, 83.5], [53.4, 92.5], [52.5, 100.0],
          [0.0, 100.0]
        ],
        onClick: () => inspectBlanket()
      },
      {
        labelKey: "clock",
        polygon: [
          [85.0, 34.0], [87.8, 34.2], [89.8, 36.2], [91.5, 38.8],
          [92.4, 42.2], [92.2, 45.2], [91.2, 47.5], [91.4, 52.0],
          [90.0, 56.5], [89.0, 59.0], [89.4, 62.6], [87.8, 60.5],
          [84.5, 60.0], [81.5, 60.4], [81.2, 56.5], [81.0, 50.5],
          [81.3, 45.5], [81.3, 42.5], [82.4, 38.5], [84.0, 35.8]
        ],
        onClick: () => inspectClock()
      }
    ]
  },

  // Bedroom Side 2 (door, drawers, ramen) — loads images/bedroom_s2.jpeg
  bedroom_s2: {
    bg: BEDROOM_S2_IMAGE,
    fallbackBg: "#121822",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "bedroomS2Intro",
    hotspots: [
      {
        labelKey: "drawer1",
        polygon: [[16.3, 62.6], [23.0, 58.6], [22.8, 66.8], [16.3, 71.2]],
        onClick: () => inspectDrawer1()
      },
      {
        labelKey: "drawer2",
        polygon: [[16.3, 72.5], [22.8, 68.0], [22.7, 76.2], [16.3, 81.5]],
        onClick: () => inspectDrawer2()
      },
      {
        labelKey: "drawer3",
        polygon: [[16.3, 82.8], [22.6, 77.6], [22.5, 85.8], [16.3, 91.5]],
        onClick: () => inspectDrawer3()
      },
      {
        labelKey: "door",
        polygon: [[39.9, 20.2], [61.1, 20.2], [61.0, 88.2], [40.0, 88.2]],
        onClick: () => inspectDoor()
      },
      {
        labelKey: "ramen",
        polygon: [
          [70.7, 63.2], [73.4, 62.1], [75.2, 62.3],
          [76.8, 59.4], [77.5, 60.2], [76.2, 63.4],
          [76.1, 65.8], [75.2, 68.2], [74.3, 69.4],
          [72.5, 69.4], [71.4, 68.1], [70.7, 65.6]
        ],
        onClick: () => inspectRamen()
      }
    ]
  },

  // Zoomed-in door close-up (peephole, doorknob, keyhole)
  door_closeup: {
    bg: DOOR_CLOSEUP_IMAGE,
    fallbackBg: "#06080c",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "doorCloseupIntro",
    hotspots: [
      {
        labelKey: "peephole",
        x: 48.0, y: 24.4, w: 4.5, h: 6.8, shape: "circle",
        onClick: () => inspectPeephole()
      },
      {
        labelKey: "doorknob",
        x: 37.8, y: 51.0, w: 4.6, h: 7.6, shape: "circle",
        onClick: () => inspectDoorknob()
      },
      {
        labelKey: "keyhole",
        x: 38.2, y: 58.6, w: 3.6, h: 6.6, shape: "circle",
        onClick: () => inspectKeyhole()
      }
    ]
  },

  // Pure black screen after the player decides to open the door (Unknown voice sequence)
  door_blackout: {
    bg: "",
    fallbackBg: "#000000",
    speakerPortrait: "",
    speaker: "",
    introKey: "",
    hotspots: []
  },

  // Twist return to the white ceiling room (images/room.png)
  room_return: {
    bg: "images/room.png",
    fallbackBg: "#e6eaec",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "roomReturnSkull",
    hotspots: []
  },

  // Narrow white tiled asylum corridor (images/full_room.jpg)
  full_room: {
    bg: FULL_ROOM_IMAGE,
    fallbackBg: "#d9e1e6",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "",
    hotspots: [
      {
        labelKey: "fullRoomCeiling",
        polygon: [[24.5, 0], [75.5, 0], [58.1, 29.9], [41.9, 29.9]],
        onClick: () => inspectFullRoomCeiling()
      },
      {
        labelKey: "fullRoomWall",
        polygon: [[0, 0], [24.5, 0], [41.9, 29.9], [41.9, 56.2], [11.0, 100.0], [0, 100.0]],
        onClick: () => inspectFullRoomWall()
      },
      {
        labelKey: "fullRoomWall",
        polygon: [[75.5, 0], [100.0, 0], [100.0, 100.0], [89.0, 100.0], [58.1, 56.2], [58.1, 29.9]],
        onClick: () => inspectFullRoomWall()
      },
      {
        labelKey: "fullRoomWall",
        polygon: [[41.9, 29.9], [58.1, 29.9], [58.1, 56.2], [41.9, 56.2]],
        onClick: () => inspectFullRoomWall()
      },
      {
        labelKey: "door",
        polygon: [[46.3, 34.3], [53.7, 34.3], [53.7, 56.3], [46.3, 56.3]],
        onClick: () => enterWhiteDoorCloseup()
      }
    ]
  },

  // Close-up of the far white steel door
  white_door_closeup: {
    bg: WHITE_DOOR_CLOSEUP_IMAGE,
    fallbackBg: "#06080c",
    speakerPortrait: SKULL_HEAD_IMAGE,
    speaker: "",
    introKey: "whiteDoorCloseupIntro",
    hotspots: [
      {
        labelKey: "whiteDoorWindow",
        polygon: [[43.2, 23.0], [56.8, 23.0], [56.8, 39.3], [43.2, 39.3]],
        onClick: () => inspectWhiteDoorWindow()
      },
      {
        labelKey: "doorknob",
        polygon: [[56.5, 46.8], [61.2, 46.8], [61.2, 62.2], [56.5, 62.2]],
        onClick: () => inspectWhiteDoorHandle()
      }
    ]
  },

  // Pure black screen after opening the white corridor door
  white_door_blackout: {
    bg: "",
    fallbackBg: "#000000",
    speakerPortrait: "",
    speaker: "",
    introKey: "",
    hotspots: []
  }
};

// Player progress saved to localStorage and exported JSON files
let state = createDefaultState();
let typingTimer = null;
let fullCurrentText = "";
let isTyping = false;
let pendingAdvance = null;
let lockDialogueHide = false;
let seqToken = 0;
let skullLoadToken = 0;

function createDefaultSins() {
  const sins = {};
  SIN_DEFINITIONS.forEach(({ key }) => {
    sins[key] = 0;
  });
  return sins;
}

function createDefaultState() {
  return {
    sceneId: "room",
    flags: {
      lampChecks: 0,
      checkedLeftVent: false,
      checkedRightVent: false,
      ventExtraChecks: 0,
      pipeChecks: 0,
      boxChecks: 0,
      checkedJunctionBox: false,
      eyesClosed: false,
      heardWakeUp: false,
      choseKeepSleeping: false,
      wokeUp: false,
      choseGoBackToSleep: false,
      exploringBedroom: false,
      resolvedClockChoice: false,
      choseClockSleep: false,
      choseClockExploreFirst: false,
      foundDrawer1Key: false,
      foundDrawer3Photo: false,
      doorUnlocked: false,
      refusedOpenDoor: false,
      doorOpened: false,
      doorKicks: 0,
      resolvedRamenChoice: false,
      ramenRepeatClicks: 0,
      pillowClicks: 0,
      blanketClicks: 0,
      visitedBedroomS2: false
    },
    sins: createDefaultSins(),
    sinSeq: 0,
    sinUpdatedSeq: createDefaultSins(),
    inventory: []
  };
}

function normalizeState(parsed) {
  const base = createDefaultState();
  const normalizedSins = { ...base.sins };
  const hasSavedSins = Boolean(parsed && parsed.sins && typeof parsed.sins === "object");

  if (hasSavedSins) {
    SIN_DEFINITIONS.forEach(({ key }) => {
      const val = Number(parsed.sins[key]);
      normalizedSins[key] = Number.isFinite(val) ? val : 0;
    });
  } else if (parsed && parsed.flags && parsed.flags.choseKeepSleeping) {
    // Preserve Sloth +1 when loading older v6 saves created before the sins table existed
    normalizedSins.sloth = 1;
  }

  const savedInventory = Array.isArray(parsed?.inventory)
    ? parsed.inventory.filter((id) => typeof id === "string" && id in ITEM_DEFINITIONS)
    : [];

  const normalizedSeqMap = createDefaultSins();
  let maxSeq = Number(parsed?.sinSeq) || 0;
  if (parsed?.sinUpdatedSeq && typeof parsed.sinUpdatedSeq === "object") {
    SIN_DEFINITIONS.forEach(({ key }) => {
      const seqVal = Number(parsed.sinUpdatedSeq[key]);
      normalizedSeqMap[key] = Number.isFinite(seqVal) ? seqVal : 0;
      if (normalizedSeqMap[key] > maxSeq) maxSeq = normalizedSeqMap[key];
    });
  }

  return {
    sceneId: parsed.sceneId,
    flags: { ...base.flags, ...(parsed.flags || {}) },
    sins: normalizedSins,
    sinSeq: maxSeq,
    sinUpdatedSeq: normalizedSeqMap,
    inventory: Array.from(new Set(savedInventory))
  };
}

// Silently update a sin counter (no on-screen notification).
function addSin(sinKey, amount = 1) {
  if (!state.sins || !(sinKey in state.sins)) return;
  state.sins[sinKey] += amount;
  if (amount > 0) {
    state.sinSeq = (Number(state.sinSeq) || 0) + 1;
    if (!state.sinUpdatedSeq || typeof state.sinUpdatedSeq !== "object") {
      state.sinUpdatedSeq = createDefaultSins();
    }
    state.sinUpdatedSeq[sinKey] = state.sinSeq;
  }
  refreshSkullPortrait();
  bagLabel.textContent = t("bagLabel");
  bagBtn.setAttribute("aria-label", t("bagLabel"));
  bagHeading.textContent = t("bagHeading");
  btnBagClose.textContent = t("bagClose");
  sceneBackBtn.textContent = t("sceneBack");
  document.getElementById("notice-heading").textContent = t("noticeHeading");
  document.getElementById("notice-body").textContent = t("noticeBody");
  document.getElementById("btn-notice-start").textContent = t("btnNoticeStart");
  document.getElementById("btn-settings").textContent = t("btnSettings");
  document.getElementById("settings-heading").textContent = t("settingsHeading");
  document.getElementById("label-master-volume").textContent = t("labelMasterVolume");
  document.getElementById("label-sfx-volume").textContent = t("labelSfxVolume");
  document.getElementById("label-amb-volume").textContent = t("labelAmbVolume");
  document.getElementById("btn-settings-test").textContent = t("btnTestSound");
  document.getElementById("btn-settings-back").textContent = t("btnSinsBack");
  if (typeof syncAudioSettingsUI === "function") syncAudioSettingsUI();

  if (!menuSinsView.classList.contains("hidden")) {
    renderSinsList();
  }
  if (!bagOverlay.classList.contains("hidden")) {
    renderBagList();
  }
}

// Returns the sin definition with the highest score.
// If multiple sins are tied for the highest score, returns the one increased MOST RECENTLY.
// Returns null only when all sins are 0.
function getDominantSin() {
  let maxScore = 0;
  let leaders = [];

  SIN_DEFINITIONS.forEach((def) => {
    const score = Number(state.sins?.[def.key] || 0);
    if (score > maxScore) {
      maxScore = score;
      leaders = [def];
    } else if (score === maxScore && score > 0) {
      leaders.push(def);
    }
  });

  if (maxScore <= 0 || leaders.length === 0) return null;
  if (leaders.length === 1) return leaders[0];

  let best = leaders[0];
  let bestSeq = Number(state.sinUpdatedSeq?.[best.key] || 0);
  for (let i = 1; i < leaders.length; i += 1) {
    const candidate = leaders[i];
    const seq = Number(state.sinUpdatedSeq?.[candidate.key] || 0);
    if (seq > bestSeq) {
      bestSeq = seq;
      best = candidate;
    }
  }
  return best;
}

function getCurrentSkullPortrait() {
  const dominant = getDominantSin();
  return dominant ? dominant.skullImage : SKULL_HEAD_IMAGE;
}

function getSinDefinition(sinKey) {
  return SIN_DEFINITIONS.find((def) => def.key === sinKey) || null;
}

function getSinLevel(sinKey) {
  return Number(state.sins?.[sinKey] || 0);
}

// Checks optional sin threshold (minLevel) and custom condition() for gated dialogue choices.
function canShowChoice(act) {
  if (act.sin) {
    const required = typeof act.minLevel === "number" ? act.minLevel : 1;
    if (getSinLevel(act.sin) < required) return false;
  }
  if (typeof act.condition === "function" && !act.condition()) {
    return false;
  }
  return true;
}

function hexToRgba(hex, alpha) {
  const clean = String(hex || "").replace("#", "");
  if (clean.length !== 6) return "";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return "";
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function tintHex(hex, mixWhite) {
  const clean = String(hex || "").replace("#", "");
  if (clean.length !== 6) return hex;
  const r = Math.round(parseInt(clean.slice(0, 2), 16) + (255 - parseInt(clean.slice(0, 2), 16)) * mixWhite);
  const g = Math.round(parseInt(clean.slice(2, 4), 16) + (255 - parseInt(clean.slice(2, 4), 16)) * mixWhite);
  const b = Math.round(parseInt(clean.slice(4, 6), 16) + (255 - parseInt(clean.slice(4, 6), 16)) * mixWhite);
  return `rgb(${r}, ${g}, ${b})`;
}

function applySinButtonStyle(btn, sinKey, explicitColor = null) {
  const def = getSinDefinition(sinKey);
  const baseHex = explicitColor || def?.color;
  if (!baseHex) return;

  btn.classList.add("sin-choice");
  const bg = hexToRgba(baseHex, 0.72) || baseHex;
  const bgHover = hexToRgba(baseHex, 0.90) || baseHex;
  const glow = hexToRgba(baseHex, 0.28) || "transparent";
  const glowHover = hexToRgba(baseHex, 0.45) || "transparent";

  btn.style.setProperty("--sin-bg", bg);
  btn.style.setProperty("--sin-bg-hover", bgHover);
  btn.style.setProperty("--sin-border", tintHex(baseHex, 0.30));
  btn.style.setProperty("--sin-border-hover", tintHex(baseHex, 0.52));
  btn.style.setProperty("--sin-text", "#f4f8ff");
  btn.style.setProperty("--sin-glow", glow);
  btn.style.setProperty("--sin-glow-hover", glowHover);
}

function renderSinsList() {
  sinsList.innerHTML = "";
  SIN_DEFINITIONS.forEach(({ key }) => {
    const value = Number(state.sins?.[key] || 0);
    const li = document.createElement("li");
    li.className = "sin-row" + (value !== 0 ? " nonzero" : "");

    const nameEl = document.createElement("span");
    nameEl.className = "sin-label";
    nameEl.textContent = getSinLabel(key);

    const valEl = document.createElement("span");
    valEl.className = "sin-value";
    valEl.textContent = value > 0 ? `+${value}` : String(value);

    li.appendChild(nameEl);
    li.appendChild(valEl);
    sinsList.appendChild(li);
  });
}

// DOM references
const stage = document.getElementById("stage");
const titleScreen = document.getElementById("title-screen");
const pauseMenu = document.getElementById("pause-menu");
const sceneBg = document.getElementById("scene-bg");
const hotspotsLayer = document.getElementById("hotspots-layer");
const blackoutLayer = document.getElementById("blackout-layer");
const dialogueBox = document.getElementById("dialogue-box");
const skullWrap = document.getElementById("skull-portrait-wrap");
const skullImg = document.getElementById("skull-portrait");
const speakerName = document.getElementById("speaker-name");
const dialogueText = document.getElementById("dialogue-text");
const dialogueActions = document.getElementById("dialogue-actions");
const titleStatus = document.getElementById("title-status");
const menuStatus = document.getElementById("menu-status");
const menuMainView = document.getElementById("menu-main-view");
const menuSinsView = document.getElementById("menu-sins-view");
const sinsList = document.getElementById("sins-list");
const langEnBtn = document.getElementById("lang-en");
const langArBtn = document.getElementById("lang-ar");
const bagBtn = document.getElementById("bag-btn");
const bagLabel = document.getElementById("bag-label");
const bagCount = document.getElementById("bag-count");
const bagOverlay = document.getElementById("bag-overlay");
const bagHeading = document.getElementById("bag-heading");
const bagList = document.getElementById("bag-list");
const bagEmpty = document.getElementById("bag-empty");
const btnBagClose = document.getElementById("btn-bag-close");
const sceneBackBtn = document.getElementById("scene-back-btn");
const sceneNavBtn = document.getElementById("scene-nav-btn");
const doorSurroundMask = document.getElementById("door-surround-mask");
const whiteFlashLayer = document.getElementById("white-flash-layer");
const eyelidLayer = document.getElementById("eyelid-layer");

function hasItem(itemId) {
  return Array.isArray(state.inventory) && state.inventory.includes(itemId);
}

function addItem(itemId) {
  if (!(itemId in ITEM_DEFINITIONS)) return;
  if (!Array.isArray(state.inventory)) state.inventory = [];
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
  }
  updateBagCount();
  if (!bagOverlay.classList.contains("hidden")) {
    renderBagList();
  }
}

function removeItem(itemId) {
  if (!Array.isArray(state.inventory)) return;
  state.inventory = state.inventory.filter((id) => id !== itemId);
  updateBagCount();
  if (!bagOverlay.classList.contains("hidden")) {
    renderBagList();
  }
}

function updateBagCount() {
  const count = Array.isArray(state.inventory) ? state.inventory.length : 0;
  bagCount.textContent = String(count);
  bagCount.classList.toggle("hidden", count === 0);
}

function updateBagButtonVisibility() {
  const inGame = titleScreen.classList.contains("hidden");
  bagBtn.classList.toggle("hidden", !inGame || state.sceneId === "door_blackout" || state.sceneId === "white_door_blackout");
  const showBackBtn =
    inGame &&
    ((state.sceneId === "door_closeup" && !state.flags.doorOpened) ||
      (state.sceneId === "white_door_closeup" && !state.flags.whiteDoorOpened));
  sceneBackBtn.classList.toggle("hidden", !showBackBtn);

  const showNav = inGame && (state.sceneId === "bedroom" || state.sceneId === "bedroom_s2");
  sceneNavBtn.classList.toggle("hidden", !showNav);
  if (state.sceneId === "bedroom_s2") {
    sceneNavBtn.innerHTML = "&#8594;";
    sceneNavBtn.setAttribute("aria-label", t("navToBedAria"));
    sceneNavBtn.title = t("navToBedAria");
  } else if (state.sceneId === "bedroom") {
    sceneNavBtn.innerHTML = "&#8592;";
    sceneNavBtn.setAttribute("aria-label", t("navToDoorAria"));
    sceneNavBtn.title = t("navToDoorAria");
  }

  updateBagCount();
}

sceneNavBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (lockDialogueHide) return;
  if (state.sceneId === "bedroom_s2") {
    switchBedroomSide("bedroom");
  } else if (state.sceneId === "bedroom") {
    switchBedroomSide("bedroom_s2");
  }
});

async function switchBedroomSide(targetSceneId) {
  if (state.sceneId === targetSceneId) return;
  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");
  if (!(await waitMs(380, token))) return;

  state.sceneId = targetSceneId;
  const target = scenes[targetSceneId];
  stage.style.background = target.fallbackBg;
  setImageSource(sceneBg, target.bg);
  resetDoorZoomUI();
  refreshSkullPortrait();
  renderSceneHotspots(target);
  updateBagButtonVisibility();

  if (!(await waitMs(120, token))) return;
  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");
  if (!(await waitMs(650, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;
}

sceneBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (state.sceneId === "door_closeup") {
    returnToBedroomSide2();
  } else if (state.sceneId === "white_door_closeup") {
    returnToFullRoom();
  }
});

function renderBagList() {
  bagList.innerHTML = "";
  const items = Array.isArray(state.inventory) ? state.inventory : [];
  if (items.length === 0) {
    bagEmpty.textContent = t("bagEmpty");
    bagEmpty.classList.remove("hidden");
    return;
  }

  bagEmpty.classList.add("hidden");
  items.forEach((itemId) => {
    const def = ITEM_DEFINITIONS[itemId];
    if (!def) return;
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bag-item-btn";
    btn.textContent = t(def.nameKey);
    btn.addEventListener("click", () => inspectInventoryItem(itemId));
    li.appendChild(btn);
    bagList.appendChild(li);
  });
}

function openBagOverlay() {
  if (!titleScreen.classList.contains("hidden") || isGamePaused()) return;
  renderBagList();
  bagOverlay.classList.remove("hidden");
}

function closeBagOverlay() {
  bagOverlay.classList.add("hidden");
}

function toggleBagOverlay() {
  if (bagOverlay.classList.contains("hidden")) openBagOverlay();
  else closeBagOverlay();
}

function inspectInventoryItem(itemId) {
  const def = ITEM_DEFINITIONS[itemId];
  if (!def) return;
  closeBagOverlay();
  showDialogue(t(def.descKey));
}

bagBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleBagOverlay();
});
btnBagClose.addEventListener("click", closeBagOverlay);
bagOverlay.addEventListener("click", (e) => {
  if (e.target === bagOverlay) closeBagOverlay();
});

function setLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  try {
    localStorage.setItem(LANG_KEY, currentLang);
  } catch {
    // ignore storage errors
  }
  applyLanguage();
}

function applyLanguage() {
  const isArabic = currentLang === "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = t("pageTitle");

  langEnBtn.classList.toggle("active", !isArabic);
  langArBtn.classList.toggle("active", isArabic);
  langEnBtn.setAttribute("aria-pressed", String(!isArabic));
  langArBtn.setAttribute("aria-pressed", String(isArabic));

  document.getElementById("title-heading").textContent = t("titleHeading");
  document.getElementById("btn-start").textContent = t("btnStart");
  document.getElementById("btn-title-load").textContent = t("btnTitleLoad");
  document.getElementById("touch-menu-btn").setAttribute("aria-label", t("touchMenuAria"));
  skullImg.alt = t("skullAlt");

  document.getElementById("menu-heading").textContent = t("menuHeading");
  document.getElementById("btn-resume").textContent = t("btnResume");
  document.getElementById("btn-sins").textContent = t("btnSins");
  document.getElementById("btn-save").textContent = t("btnSave");
  document.getElementById("btn-load").textContent = t("btnLoad");
  document.getElementById("btn-export").textContent = t("btnExport");
  document.getElementById("label-import").textContent = t("labelImport");
  document.getElementById("btn-exit").textContent = t("btnExit");
  document.getElementById("sins-heading").textContent = t("sinsHeading");
  document.getElementById("btn-sins-back").textContent = t("btnSinsBack");

  titleStatus.textContent = "";
  menuStatus.textContent = "";

  if (!menuSinsView.classList.contains("hidden")) {
    renderSinsList();
  }
}

langEnBtn.addEventListener("click", () => setLanguage("en"));
langArBtn.addEventListener("click", () => setLanguage("ar"));

function isGamePaused() {
  return !pauseMenu.classList.contains("hidden");
}

function cancelSequence() {
  seqToken += 1;
  clearInterval(typingTimer);
  typingTimer = null;
  isTyping = false;
  pendingAdvance = null;
  lockDialogueHide = false;
}

function resetDoorZoomUI() {
  doorSurroundMask.classList.add("instant");
  doorSurroundMask.classList.remove("active", "zoomed", "full-door-mask");
  void doorSurroundMask.offsetWidth;
  doorSurroundMask.classList.remove("instant");
  sceneBg.classList.remove("door-zooming", "door-zoom-instant", "full-door-zooming", "full-door-zoom-instant", "waking-blur", "waking-clear");
  whiteFlashLayer.classList.remove("bright");
  eyelidLayer.classList.remove("active", "closed", "half", "wide", "open", "instant");
}

function resetBlackoutUI() {
  blackoutLayer.classList.add("instant");
  blackoutLayer.classList.remove("active", "waking");
  void blackoutLayer.offsetWidth;
  blackoutLayer.classList.remove("instant");
  dialogueBox.classList.remove("blackout-mode");
  resetDoorZoomUI();
}

// Sleep helper that respects pause menu (Z key) and cancels safely via token
function waitMs(ms, token) {
  return new Promise((resolve) => {
    let remaining = ms;
    let last = Date.now();

    function tick() {
      if (token !== seqToken) {
        resolve(false);
        return;
      }
      const now = Date.now();
      if (!isGamePaused()) {
        remaining -= now - last;
      }
      last = now;

      if (remaining <= 0) {
        resolve(true);
      } else {
        setTimeout(tick, Math.min(60, Math.max(20, remaining)));
      }
    }

    setTimeout(tick, 40);
  });
}

// Typewriter helper for scripted blackout beats (pauses cleanly when Z menu is open)
function typeBeat(text, charDelay, token) {
  return new Promise((resolve) => {
    const chars = Array.from(text);
    fullCurrentText = text;
    applyDialogueSinColor(null);
    dialogueText.textContent = "";
    dialogueActions.innerHTML = "";
    dialogueBox.classList.remove("hidden");
    isTyping = true;

    let i = 0;
    let acc = 0;
    let last = Date.now();

    function step() {
      if (token !== seqToken) {
        resolve(false);
        return;
      }
      const now = Date.now();
      if (!isGamePaused()) {
        acc += now - last;
        while (acc >= charDelay && i < chars.length) {
          const ch = chars[i++];
          dialogueText.textContent += ch;
          playTypeTick(ch, null);
          acc -= charDelay;
        }
      }
      last = now;

      if (i >= chars.length) {
        isTyping = false;
        resolve(true);
      } else {
        setTimeout(step, 20);
      }
    }

    setTimeout(step, 20);
  });
}

function appendDialogueButtons(actions = []) {
  dialogueActions.innerHTML = "";
  actions.filter(canShowChoice).forEach((act) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = act.label;

    // Color comes from the choice's linked sin (or currently dominant sin if useDominantColor is true)
    const colorSinKey = act.useDominantColor ? (getDominantSin()?.key || act.sin) : act.sin;
    if (act.variant === "white") {
      btn.classList.add("choice-white");
    } else if (colorSinKey || act.color) {
      applySinButtonStyle(btn, colorSinKey, act.color);
    }

    btn.addEventListener("click", (e) => {
      if (isTouchClickSuppressed()) return;
      e.stopPropagation();
      pendingAdvance = null;
      act.onClick();
    });
    dialogueActions.appendChild(btn);
  });
}

function showWakeUpChoices() {
  if (state.flags.choseKeepSleeping) {
    appendDialogueButtons([
      {
        label: t("choiceWakeUp"),
        onClick: () => wakeUpToBedroom()
      }
    ]);
    return;
  }

  appendDialogueButtons([
    {
      label: t("choiceWakeUp"),
      onClick: () => wakeUpToBedroom()
    },
    {
      label: t("choiceKeepSleeping"),
      onClick: () => handleKeepSleeping()
    }
  ]);
}

async function handleKeepSleeping() {
  if (state.sceneId !== "blackout" || state.flags.choseKeepSleeping) return;

  cancelSequence();
  const token = seqToken;
  lockDialogueHide = true;
  state.flags.choseKeepSleeping = true;
  addSin("sloth", 1); // Hidden from the player; visible only via Z -> Sins

  dialogueActions.innerHTML = "";
  if (!(await typeBeat(t("lazyKeepSleepingLine"), 32, token))) return;
  if (!(await waitMs(350, token))) return;

  showWakeUpChoices();
}

// Object interactions
function inspectLamp() {
  if (state.sceneId !== "room" || state.flags.eyesClosed) return;

  state.flags.lampChecks += 1;
  triggerLampFlash();
  playSfx("lamp");

  if (state.flags.lampChecks === 1) {
    showDialogue(t("lamp1"));
  } else if (state.flags.lampChecks === 2) {
    showDialogue(t("lamp2"));
  } else if (state.flags.lampChecks === 3) {
    showDialogue(
      t("lamp3"),
      [{ label: t("choiceContinue"), onClick: () => offerCloseEyes() }],
      { onAdvance: () => offerCloseEyes() }
    );
  } else {
    offerCloseEyes();
  }
}

function offerCloseEyes() {
  if (state.sceneId !== "room" || state.flags.eyesClosed) return;

  showDialogue(t("closeEyesQuestion"), [
    {
      label: t("choiceCloseEyes"),
      onClick: () => startBlackoutSequence(false)
    },
    {
      label: t("choiceKeepEyesOpen"),
      onClick: () => showDialogue(t("keepEyesOpenReply"))
    }
  ]);
}

async function startBlackoutSequence(instantRestore = false) {
  cancelSequence();
  const token = seqToken;

  state.sceneId = "blackout";
  startAmbienceForScene("blackout");
  state.flags.eyesClosed = true;
  state.flags.wokeUp = false;
  lockDialogueHide = true;

  // Hide room click targets and prepare pure black presentation
  hotspotsLayer.innerHTML = "";
  speakerName.textContent = "";
  speakerName.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  refreshSkullPortrait();

  if (instantRestore && state.flags.heardWakeUp) {
    blackoutLayer.classList.add("instant", "active");
    blackoutLayer.classList.remove("waking");
    void blackoutLayer.offsetWidth;
    blackoutLayer.classList.remove("instant");
    stage.style.background = "#000000";
    sceneBg.style.display = "none";
    dialogueBox.classList.add("blackout-mode");
    dialogueBox.classList.remove("hidden");
    const restoredLine = state.flags.choseKeepSleeping
      ? t("lazyKeepSleepingLine")
      : t("wakeUpLine");
    fullCurrentText = restoredLine;
    dialogueText.textContent = restoredLine;
    isTyping = false;
    showWakeUpChoices();
    return;
  }

  state.flags.heardWakeUp = false;
  state.flags.choseKeepSleeping = false;
  dialogueBox.classList.add("hidden");

  if (instantRestore) {
    blackoutLayer.classList.add("instant", "active");
    blackoutLayer.classList.remove("waking");
    void blackoutLayer.offsetWidth;
    blackoutLayer.classList.remove("instant");
  } else {
    blackoutLayer.classList.remove("waking");
    blackoutLayer.classList.add("active");
  }

  // Wait for eyes to shut completely into pure darkness
  if (!(await waitMs(instantRestore ? 700 : 1550, token))) return;

  stage.style.background = "#000000";
  sceneBg.style.display = "none";
  dialogueBox.classList.add("blackout-mode");

  // Skull speaks in darkness: "..." -> ".." -> "..." -> wakeUpLine
  if (!(await typeBeat("...", 180, token))) return;
  if (!(await waitMs(900, token))) return;

  if (!(await typeBeat("..", 180, token))) return;
  if (!(await waitMs(850, token))) return;

  if (!(await typeBeat("...", 180, token))) return;
  if (!(await waitMs(1100, token))) return;

  if (!(await typeBeat(t("wakeUpLine"), 42, token))) return;
  state.flags.heardWakeUp = true;

  if (!(await waitMs(450, token))) return;
  showWakeUpChoices();
}

async function wakeUpToBedroom() {
  cancelSequence();
  const token = seqToken;

  state.sceneId = "bedroom_ceiling";
  startAmbienceForScene("bedroom_ceiling");
  state.flags.eyesClosed = false;
  state.flags.wokeUp = true;
  lockDialogueHide = true;

  // Keep pure black screen solid while swapping to images/bedroom_ceiling.png underneath
  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  dialogueBox.classList.remove("blackout-mode");
  blackoutLayer.classList.add("instant", "active");
  blackoutLayer.classList.remove("waking");
  void blackoutLayer.offsetWidth;
  blackoutLayer.classList.remove("instant");

  const bedroom = scenes.bedroom_ceiling;
  stage.style.background = bedroom.fallbackBg;
  setImageSource(sceneBg, bedroom.bg);
  refreshSkullPortrait();
  renderSceneHotspots(bedroom);

  if (bedroom.speaker) {
    speakerName.textContent = bedroom.speaker;
    speakerName.classList.remove("hidden");
  } else {
    speakerName.textContent = "";
    speakerName.classList.add("hidden");
  }

  // Brief pause so the new background paints cleanly behind the black screen
  if (!(await waitMs(180, token))) return;

  // Smooth fade from pure black as the player wakes up and sees their bedroom ceiling
  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");

  if (!(await waitMs(1450, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;

  if (bedroom.introKey) {
    showDialogue(t(bedroom.introKey));
  }
}

function getBedroomCeilingActions() {
  return [
    {
      label: t("choiceGetUpExplore"),
      onClick: () => getUpAndExplore()
    },
    {
      // Unlocked only if the player chose "Keep sleeping" earlier AND Sloth >= 1.
      // Colored dynamically from SIN_DEFINITIONS.sloth (blue).
      label: t("choiceGoBackToSleep"),
      sin: "sloth",
      minLevel: 1,
      condition: () => Boolean(state.flags.choseKeepSleeping) && !state.flags.choseGoBackToSleep,
      onClick: () => handleGoBackToSleep()
    }
  ];
}

function inspectBedroomCeiling() {
  if (state.sceneId !== "bedroom_ceiling" || lockDialogueHide) return;

  // Don't restart/flicker active choice buttons when clicking empty background space
  if (!dialogueBox.classList.contains("hidden") && dialogueActions.children.length > 0) {
    return;
  }

  if (state.flags.exploringBedroom) {
    showDialogue(t("alreadyExploring"));
    return;
  }

  if (state.flags.choseGoBackToSleep) {
    showDialogue(t("cantEscapeReality"), [
      {
        label: t("choiceGetUpExplore"),
        onClick: () => getUpAndExplore()
      }
    ]);
    return;
  }

  const actions = getBedroomCeilingActions();
  const hasSinChoice = actions.some((act) => act.sin && canShowChoice(act));
  const promptText = hasSinChoice ? t("bedroomChoiceLine") : t("bedroomChoiceLinePlain");
  showDialogue(promptText, actions);
}

async function handleGoBackToSleep() {
  if (state.sceneId !== "bedroom_ceiling" || state.flags.choseGoBackToSleep) return;

  cancelSequence();
  const token = seqToken;
  lockDialogueHide = true;
  state.flags.choseGoBackToSleep = true;
  addSin("sloth", 1); // Silently raises Sloth by +1 (visible only via Z -> Sins)

  dialogueActions.innerHTML = "";
  if (!(await typeBeat(t("cantEscapeReality"), 32, token))) return;
  if (!(await waitMs(350, token))) return;

  lockDialogueHide = false;
  appendDialogueButtons([
    {
      label: t("choiceGetUpExplore"),
      onClick: () => getUpAndExplore()
    }
  ]);
}

async function getUpAndExplore() {
  if (state.sceneId !== "bedroom_ceiling") return;

  cancelSequence();
  const token = seqToken;
  state.flags.exploringBedroom = true;
  lockDialogueHide = true;

  // Brief fade through black into the bedroom exploration scene (images/bedroom.png)
  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");

  if (!(await waitMs(950, token))) return;

  state.sceneId = "bedroom";
  startAmbienceForScene("bedroom");
  const bedroomScene = scenes.bedroom;
  stage.style.background = bedroomScene.fallbackBg;
  setImageSource(sceneBg, bedroomScene.bg);
  refreshSkullPortrait();
  renderSceneHotspots(bedroomScene);

  if (bedroomScene.speaker) {
    speakerName.textContent = bedroomScene.speaker;
    speakerName.classList.remove("hidden");
  } else {
    speakerName.textContent = "";
    speakerName.classList.add("hidden");
  }

  if (!(await waitMs(180, token))) return;

  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");

  if (!(await waitMs(1450, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;

  if (bedroomScene.introKey) {
    showDialogue(t(bedroomScene.introKey));
  }
}

// Helper: prevents background hotspot clicks from interrupting an active button prompt
function isBedroomChoiceOpen() {
  return !dialogueBox.classList.contains("hidden") && dialogueActions.children.length > 0;
}

// Bedroom object interactions (Pillow, Blanket, Clock)
function inspectPillow() {
  if (state.sceneId !== "bedroom" || lockDialogueHide || isBedroomChoiceOpen()) return;

  state.flags.pillowClicks = (state.flags.pillowClicks || 0) + 1;
  const count = state.flags.pillowClicks;
  const dominant = getDominantSin()?.key || null;

  if (count >= 4) {
    showDialogue(t("ellipsis"));
    return;
  }

  if (dominant === "pride") {
    showDialogue(count === 1 ? t("pillowPride1") : t("pillowPride2"), [], { sin: "pride" });
    return;
  }

  if (dominant === "wrath") {
    showDialogue(count === 1 ? t("pillowWrath1") : t("pillowWrath2"), [], { sin: "wrath" });
    return;
  }

  const isLazy = dominant === "sloth" || getSinLevel("sloth") >= PILLOW_SLOTH_THRESHOLD;
  if (isLazy) {
    showDialogue(count === 1 ? t("pillowLazy") : t("pillowSloth2"), [], dominant === "sloth" ? { sin: "sloth" } : {});
    return;
  }

  showDialogue(t("pillowNormal"));
}

function inspectBlanket() {
  if (state.sceneId !== "bedroom" || lockDialogueHide || isBedroomChoiceOpen()) return;

  state.flags.blanketClicks = (state.flags.blanketClicks || 0) + 1;
  const count = state.flags.blanketClicks;
  const dominant = getDominantSin()?.key || null;

  if (count >= 4) {
    showDialogue(t("ellipsis"));
    return;
  }

  if (dominant === "pride") {
    showDialogue(count === 1 ? t("blanketPride1") : t("blanketPride2"), [], { sin: "pride" });
    return;
  }

  if (dominant === "wrath") {
    showDialogue(count === 1 ? t("blanketWrath1") : t("blanketWrath2"), [], { sin: "wrath" });
    return;
  }

  const isLazy = dominant === "sloth" || getSinLevel("sloth") >= BLANKET_SLOTH_THRESHOLD;
  if (isLazy) {
    showDialogue(count === 1 ? t("blanketLazy") : t("blanketSloth2"), [], dominant === "sloth" ? { sin: "sloth" } : {});
    return;
  }

  showDialogue(t("blanketNormal"));
}

function inspectClock() {
  if (state.sceneId !== "bedroom" || lockDialogueHide || isBedroomChoiceOpen()) return;

  // Once the player has already left for bedroom_s2, the clock only shows the time (no Go Explore prompt)
  if (state.flags.visitedBedroomS2) {
    showDialogue(t("clockTime"));
    return;
  }

  showDialogue(
    t("clockTime"),
    [{ label: t("choiceContinue"), onClick: () => showClockReaction() }],
    { onAdvance: () => showClockReaction() }
  );
}

function showClockReaction() {
  if (state.sceneId !== "bedroom" || lockDialogueHide) return;

  if (state.flags.choseClockSleep) {
    showDialogue(t("clockAfterSleep"), [
      { label: t("choiceGoExplore"), onClick: () => goToBedroomSide2() },
      { label: t("choiceNotNow"), variant: "white", onClick: () => dialogueBox.classList.add("hidden") }
    ]);
    return;
  }

  if (state.flags.choseClockExploreFirst) {
    showDialogue(t("clockDisappointed"), [
      { label: t("choiceGoExplore"), onClick: () => goToBedroomSide2() },
      { label: t("choiceNotNow"), variant: "white", onClick: () => dialogueBox.classList.add("hidden") }
    ]);
    return;
  }

  // Always offer the blue Sloth "Go back to sleep" choice (even when Sloth is 0),
  // and it disappears automatically once the player enters bedroom_s2.
  showDialogue(t("clockLazyPrompt"), [
    {
      label: t("choiceGoBackToSleep"),
      sin: "sloth",
      minLevel: 0,
      onClick: () => handleClockGoBackToSleep()
    },
    {
      label: t("choiceContinueExploring"),
      variant: "white",
      onClick: () => handleClockExploreFirst()
    },
    {
      label: t("choiceNotNow"),
      onClick: () => dialogueBox.classList.add("hidden")
    }
  ]);
}

async function handleClockGoBackToSleep() {
  if (state.sceneId !== "bedroom" || state.flags.resolvedClockChoice) return;

  cancelSequence();
  const token = seqToken;
  lockDialogueHide = true;
  state.flags.resolvedClockChoice = true;
  state.flags.choseClockSleep = true;
  addSin("sloth", 1); // Silently raises Sloth by +1 (visible only via Z -> Sins)

  dialogueActions.innerHTML = "";
  if (!(await typeBeat(t("clockAfterSleep"), 30, token))) return;
  if (!(await waitMs(300, token))) return;

  lockDialogueHide = false;
  appendDialogueButtons([
    {
      label: t("choiceGoExplore"),
      onClick: () => goToBedroomSide2()
    },
    {
      label: t("choiceNotNow"),
      variant: "white",
      onClick: () => dialogueBox.classList.add("hidden")
    }
  ]);
}

function handleClockExploreFirst() {
  if (state.sceneId !== "bedroom" || state.flags.resolvedClockChoice) return;

  cancelSequence();
  state.flags.resolvedClockChoice = true;
  state.flags.choseClockExploreFirst = true;
  showDialogue(t("clockDisappointed"), [
    { label: t("choiceGoExplore"), onClick: () => goToBedroomSide2() },
    { label: t("choiceNotNow"), variant: "white", onClick: () => dialogueBox.classList.add("hidden") }
  ]);
}

async function goToBedroomSide2() {
  if (state.sceneId !== "bedroom") return;

  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");

  if (!(await waitMs(800, token))) return;

  state.sceneId = "bedroom_s2";
  startAmbienceForScene("bedroom_s2");
  state.flags.visitedBedroomS2 = true;
  const side2 = scenes.bedroom_s2;
  stage.style.background = side2.fallbackBg;
  setImageSource(sceneBg, side2.bg);
  refreshSkullPortrait();
  renderSceneHotspots(side2);
  updateBagButtonVisibility();

  if (side2.speaker) {
    speakerName.textContent = side2.speaker;
    speakerName.classList.remove("hidden");
  } else {
    speakerName.textContent = "";
    speakerName.classList.add("hidden");
  }

  if (!(await waitMs(180, token))) return;

  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");

  if (!(await waitMs(1250, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;

  if (side2.introKey) {
    showDialogue(t(side2.introKey));
  }
}

// Bedroom Side 2 (bedroom_s2) object interactions
function inspectDrawer1() {
  if (state.sceneId !== "bedroom_s2" || lockDialogueHide || isBedroomChoiceOpen()) return;
  playSfx("drawer");

  if (!state.flags.foundDrawer1Key) {
    state.flags.foundDrawer1Key = true;
    addItem("bedroom_key");
    playSfx("itemPickup");
    showDialogue(t("drawer1FoundKey"));
    return;
  }
  showDialogue(t("drawer1Empty"));
}

function inspectDrawer2() {
  if (state.sceneId !== "bedroom_s2" || lockDialogueHide || isBedroomChoiceOpen()) return;
  playSfx("drawer");
  showDialogue(t("drawer2Empty"));
}

function inspectDrawer3() {
  if (state.sceneId !== "bedroom_s2" || lockDialogueHide || isBedroomChoiceOpen()) return;
  playSfx("drawer");

  if (!state.flags.foundDrawer3Photo) {
    state.flags.foundDrawer3Photo = true;
    addItem("black_photo");
    playSfx("itemPickup");
    showDialogue(t("drawer3FoundPhoto"));
    return;
  }
  showDialogue(t("drawer3Empty"));
}

function inspectDoor() {
  if (state.sceneId !== "bedroom_s2" || lockDialogueHide || isBedroomChoiceOpen()) return;

  showDialogue(t("doorConfirm"), [
    {
      label: t("choiceYes"),
      onClick: () => enterDoorCloseup()
    },
    {
      label: t("choiceNo"),
      variant: "white",
      onClick: () => showDialogue(t("doorStay"))
    }
  ]);
}

async function enterDoorCloseup() {
  if (state.sceneId !== "bedroom_s2") return;

  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  hotspotsLayer.innerHTML = "";

  // Step 1: Everything around the door turns black + approaching footsteps play
  playSfx("footsteps");
  doorSurroundMask.classList.remove("instant", "zoomed");
  doorSurroundMask.classList.add("active");
  if (!(await waitMs(620, token))) return;

  // Step 2: Smoothly zoom straight into the door until it fills the screen
  doorSurroundMask.classList.add("zoomed");
  sceneBg.classList.remove("door-zoom-instant");
  void sceneBg.offsetWidth;
  sceneBg.classList.add("door-zooming");
  if (!(await waitMs(1180, token))) return;

  // Step 3: Swap seamlessly into the crisp door_closeup image at full scale
  state.sceneId = "door_closeup";
  startAmbienceForScene("door_closeup");
  const doorScene = scenes.door_closeup;
  stage.style.background = doorScene.fallbackBg;
  setImageSource(sceneBg, doorScene.bg);
  resetDoorZoomUI();
  refreshSkullPortrait();
  renderSceneHotspots(doorScene);
  updateBagButtonVisibility();
  lockDialogueHide = false;

  if (doorScene.introKey) {
    showDialogue(t(doorScene.introKey));
  }
}

async function returnToBedroomSide2() {
  if (state.sceneId !== "door_closeup") return;

  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  hotspotsLayer.innerHTML = "";

  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");
  if (!(await waitMs(520, token))) return;

  state.sceneId = "bedroom_s2";
  const side2 = scenes.bedroom_s2;
  stage.style.background = side2.fallbackBg;
  setImageSource(sceneBg, side2.bg);
  resetDoorZoomUI();
  refreshSkullPortrait();
  renderSceneHotspots(side2);
  updateBagButtonVisibility();

  if (!(await waitMs(140, token))) return;

  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");

  if (!(await waitMs(850, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;
}

// Door close-up interactions (Peephole, Doorknob, Keyhole)
function inspectPeephole() {
  if (state.sceneId !== "door_closeup" || lockDialogueHide || isBedroomChoiceOpen()) return;
  showDialogue(t("peepholeDark"));
}

function showOpenDoorConfirm(promptText) {
  showDialogue(promptText, [
    {
      label: t("choiceYes"),
      onClick: () => enterDoorBlackout()
    },
    {
      label: t("choiceNo"),
      variant: "white",
      onClick: () => {
        state.flags.refusedOpenDoor = true;
        showDialogue(t("ellipsis"));
      }
    }
  ]);
}

function handleKickDoor() {
  if (state.sceneId !== "door_closeup" || state.flags.doorUnlocked || state.flags.doorKicks >= 2) return;

  playSfx("kick");
  state.flags.doorKicks += 1;
  addSin("wrath", 1); // Silently raises Wrath by +1 per kick (total +2 after 2 kicks)

  const isWrathDom = getDominantSin()?.key === "wrath";

  if (state.flags.doorKicks === 1) {
    showDialogue(
      isWrathDom ? t("doorKick1Wrath") : t("doorKick1"),
      [
        {
          label: t("choiceKickDoorAgain"),
          sin: "wrath",
          minLevel: 0,
          onClick: () => handleKickDoor()
        },
        {
          label: t("choiceStop"),
          variant: "white",
          onClick: () => dialogueBox.classList.add("hidden")
        }
      ],
      isWrathDom ? { sin: "wrath" } : {}
    );
    return;
  }

  // 2nd kick — door refuses to budge without the key
  showDialogue(
    isWrathDom ? t("doorKick2Wrath") : t("doorKick2"),
    [],
    isWrathDom ? { sin: "wrath" } : {}
  );
}

function inspectDoorknob() {
  if (state.sceneId !== "door_closeup" || lockDialogueHide || isBedroomChoiceOpen()) return;

  if (!state.flags.doorUnlocked) {
    if (state.flags.doorKicks >= 2) {
      showDialogue(t("doorKick2"));
      return;
    }

    const kickLabel = state.flags.doorKicks === 0 ? t("choiceKickDoor") : t("choiceKickDoorAgain");
    showDialogue(t("doorknobLocked"), [
      {
        label: kickLabel,
        sin: "wrath",
        minLevel: 0,
        onClick: () => handleKickDoor()
      },
      {
        label: t("choiceStop"),
        variant: "white",
        onClick: () => dialogueBox.classList.add("hidden")
      }
    ]);
    return;
  }

  if (state.flags.doorOpened) {
    enterDoorBlackout();
    return;
  }

  // After refusing once, the skull stays silently at "..." while still offering Yes / No
  if (state.flags.refusedOpenDoor) {
    showOpenDoorConfirm(t("ellipsis"));
    return;
  }

  showOpenDoorConfirm(t("doorknobEerieAsk"));
}

function hideSkullPortraitNow() {
  skullLoadToken += 1;
  skullWrap.classList.add("hidden");
  skullWrap.style.display = "none";
  skullImg.removeAttribute("src");
}

function showUnknownFinalDialogue() {
  if (state.sceneId !== "room_return") return;
  // Hide Skull Head portrait and show Unknown voice speaking right inside the room
  hideSkullPortraitNow();
  speakerName.textContent = t("unknownSpeaker");
  speakerName.classList.remove("hidden");
  showDialogue(
    t("unknownFinalLine"),
    [{ label: t("choiceContinue"), onClick: () => showSkullFindVoiceDialogue() }],
    { onAdvance: () => showSkullFindVoiceDialogue() }
  );
}

function showSkullFindVoiceDialogue() {
  if (state.sceneId !== "room_return") return;
  // Restore Skull Head portrait and hide the Unknown speaker label
  speakerName.textContent = "";
  speakerName.classList.add("hidden");
  refreshSkullPortrait();

  const dominant = getDominantSin()?.key || null;
  let textKey = "findVoiceNeutral";
  let sinColor = null;
  if (dominant === "pride") {
    textKey = "findVoicePride";
    sinColor = "pride";
  } else if (dominant === "wrath") {
    textKey = "findVoiceWrath";
    sinColor = "wrath";
  } else if (dominant === "sloth") {
    textKey = "findVoiceSloth";
    sinColor = "sloth";
  }

  showDialogue(
    t(textKey),
    [{ label: t("choiceContinue"), onClick: () => enterFullRoom() }],
    { sin: sinColor, onAdvance: () => enterFullRoom() }
  );
}

async function enterFullRoom() {
  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  speakerName.textContent = "";
  speakerName.classList.add("hidden");
  hotspotsLayer.innerHTML = "";

  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");
  if (!(await waitMs(480, token))) return;

  state.sceneId = "full_room";
  state.flags.whiteDoorOpened = false;
  startAmbienceForScene("full_room");
  const roomScene = scenes.full_room;
  stage.style.background = roomScene.fallbackBg;
  setImageSource(sceneBg, roomScene.bg);
  resetDoorZoomUI();
  refreshSkullPortrait();
  renderSceneHotspots(roomScene);
  updateBagButtonVisibility();

  if (!(await waitMs(150, token))) return;
  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");
  if (!(await waitMs(750, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;
}

function inspectFullRoomWall() {
  if (state.sceneId !== "full_room" || lockDialogueHide) return;
  showDialogue(t("fullRoomWall"));
}

function inspectFullRoomCeiling() {
  if (state.sceneId !== "full_room" || lockDialogueHide) return;
  showDialogue(t("fullRoomCeiling"));
}

async function enterWhiteDoorCloseup() {
  if (state.sceneId !== "full_room" || lockDialogueHide) return;

  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  hotspotsLayer.innerHTML = "";

  // Step 1: Everything around the far white door fades to pure black + footsteps sound
  playSfx("footsteps");
  doorSurroundMask.classList.remove("instant", "zoomed");
  doorSurroundMask.classList.add("full-door-mask", "active");
  if (!(await waitMs(650, token))) return;

  // Step 2: Smoothly zoom straight into the white door as the player approaches
  doorSurroundMask.classList.add("zoomed");
  sceneBg.classList.remove("full-door-zoom-instant");
  void sceneBg.offsetWidth;
  sceneBg.classList.add("full-door-zooming");
  if (!(await waitMs(1280, token))) return;

  // Step 3: Swap seamlessly into the close-up white door image
  state.sceneId = "white_door_closeup";
  startAmbienceForScene("white_door_closeup");
  const wdScene = scenes.white_door_closeup;
  stage.style.background = wdScene.fallbackBg;
  setImageSource(sceneBg, wdScene.bg);
  resetDoorZoomUI();
  refreshSkullPortrait();
  renderSceneHotspots(wdScene);
  updateBagButtonVisibility();
  lockDialogueHide = false;

  if (wdScene.introKey) {
    showDialogue(t(wdScene.introKey));
  }
}

async function returnToFullRoom() {
  if (state.sceneId !== "white_door_closeup" || lockDialogueHide) return;

  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;

  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  hotspotsLayer.innerHTML = "";

  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");
  if (!(await waitMs(500, token))) return;

  state.sceneId = "full_room";
  startAmbienceForScene("full_room");
  const roomScene = scenes.full_room;
  stage.style.background = roomScene.fallbackBg;
  setImageSource(sceneBg, roomScene.bg);
  resetDoorZoomUI();
  refreshSkullPortrait();
  renderSceneHotspots(roomScene);
  updateBagButtonVisibility();

  if (!(await waitMs(140, token))) return;
  blackoutLayer.classList.add("waking");
  blackoutLayer.classList.remove("active");
  if (!(await waitMs(750, token))) return;
  blackoutLayer.classList.remove("waking");
  lockDialogueHide = false;
}

function inspectWhiteDoorWindow() {
  if (state.sceneId !== "white_door_closeup" || lockDialogueHide) return;
  showDialogue(t("whiteDoorWindow"));
}

function inspectWhiteDoorHandle() {
  if (state.sceneId !== "white_door_closeup" || lockDialogueHide) return;

  const dominant = getDominantSin()?.key || null;
  let askKey = "whiteDoorHandleAskNeutral";
  let openKey = "whiteDoorHandleOpenNeutral";
  let refuseKey = "whiteDoorHandleRefuseNeutral";
  let sinColor = null;

  if (dominant === "pride") {
    askKey = "whiteDoorHandleAskPride";
    openKey = "whiteDoorHandleOpenPride";
    refuseKey = "whiteDoorHandleRefusePride";
    sinColor = "pride";
  } else if (dominant === "wrath") {
    askKey = "whiteDoorHandleAskWrath";
    openKey = "whiteDoorHandleOpenWrath";
    refuseKey = "whiteDoorHandleRefuseWrath";
    sinColor = "wrath";
  } else if (dominant === "sloth") {
    askKey = "whiteDoorHandleAskSloth";
    openKey = "whiteDoorHandleOpenSloth";
    refuseKey = "whiteDoorHandleRefuseSloth";
    sinColor = "sloth";
  }

  showDialogue(
    t(askKey),
    [
      {
        label: t("choiceYes"),
        onClick: () => enterWhiteDoorBlackout(t(openKey), sinColor)
      },
      {
        label: t("choiceNo"),
        onClick: () => showDialogue(t(refuseKey), [], { sin: sinColor })
      }
    ],
    { sin: sinColor }
  );
}

async function enterWhiteDoorBlackout(openingLine, sinColor = null) {
  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;
  state.flags.whiteDoorOpened = true;
  updateBagButtonVisibility();
  hotspotsLayer.innerHTML = "";

  playSfx("doorCreak");
  dialogueActions.innerHTML = "";
  showDialogue(openingLine, [], { sin: sinColor });
  if (!(await waitMs(1150, token))) return;

  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");
  if (!(await waitMs(950, token))) return;

  state.sceneId = "white_door_blackout";
  startAmbienceForScene("white_door_blackout");
  stage.style.background = "#000000";
  setImageSource(sceneBg, "");
  resetDoorZoomUI();
  hideSkullPortraitNow();
  dialogueBox.classList.add("hidden");
  dialogueActions.innerHTML = "";
  dialogueText.textContent = "";
  updateBagButtonVisibility();
}

function showRoomReturnDialogue(returnScene) {
  const dominantReturn = getDominantSin()?.key || null;
  const nextBtn = [{ label: t("choiceContinue"), onClick: () => showUnknownFinalDialogue() }];

  if (dominantReturn === "wrath") {
    const showWrath2 = () => {
      showDialogue(t("roomReturnWrath2"), nextBtn, {
        sin: "wrath",
        onAdvance: () => showUnknownFinalDialogue()
      });
    };
    showDialogue(
      t("roomReturnWrath1"),
      [{ label: t("choiceContinue"), onClick: showWrath2 }],
      { sin: "wrath", onAdvance: showWrath2 }
    );
  } else if (dominantReturn === "pride") {
    showDialogue(t("roomReturnPride"), nextBtn, {
      sin: "pride",
      onAdvance: () => showUnknownFinalDialogue()
    });
  } else if (returnScene && returnScene.introKey) {
    // Sloth and neutral both use the original white line
    showDialogue(t(returnScene.introKey), nextBtn, {
      onAdvance: () => showUnknownFinalDialogue()
    });
  } else {
    showUnknownFinalDialogue();
  }
}

async function enterDoorBlackout() {
  cancelSequence();
  closeBagOverlay();
  const token = seqToken;
  lockDialogueHide = true;
  state.flags.doorOpened = true;
  updateBagButtonVisibility(); // immediately hides the top-right Back button
  hotspotsLayer.innerHTML = "";

  // Brief opening line, then smooth fade into pure black
  dialogueActions.innerHTML = "";
  playSfx("doorCreak");
  if (!(await typeBeat(t("doorknobOpen"), 34, token))) return;
  if (!(await waitMs(900, token))) return;

  dialogueBox.classList.add("hidden");
  dialogueText.textContent = "";
  blackoutLayer.classList.remove("instant", "waking");
  blackoutLayer.classList.add("active");
  if (!(await waitMs(1100, token))) return;

  state.sceneId = "door_blackout";
  startAmbienceForScene("door_blackout");
  stage.style.background = "#000000";
  setImageSource(sceneBg, "");
  resetDoorZoomUI();
  updateBagButtonVisibility();

  // Switch to pure-black dialogue WITHOUT the Skull Head portrait — Unknown voice speaks
  hideSkullPortraitNow();
  dialogueBox.classList.add("blackout-mode");
  speakerName.textContent = t("unknownSpeaker");
  speakerName.classList.remove("hidden");

  if (!(await waitMs(650, token))) return;

  if (!(await typeBeat(t("unknownSorry1"), 55, token))) return;
  if (!(await waitMs(850, token))) return;

  if (!(await typeBeat(t("unknownSorry2"), 55, token))) return;
  if (!(await waitMs(850, token))) return;

  if (!(await typeBeat(t("unknownSorry3"), 60, token))) return;
  if (!(await waitMs(950, token))) return;

  if (!(await typeBeat(t("unknownDidntMean"), 58, token))) return;
  if (!(await waitMs(1050, token))) return;

  // Hide speaker label for the trailing dots: . -> .. -> ...
  speakerName.textContent = "";
  speakerName.classList.add("hidden");

  if (!(await typeBeat(".", 180, token))) return;
  if (!(await waitMs(650, token))) return;

  if (!(await typeBeat("..", 180, token))) return;
  if (!(await waitMs(650, token))) return;

  if (!(await typeBeat("...", 180, token))) return;
  if (!(await waitMs(1050, token))) return;

  // Clear pocket items (e.g. the photo is gone as if you never owned it)
  state.inventory = [];
  updateBagCount();

  // Prepare the white ceiling room underneath closed eyelids + soft white surgical glow
  dialogueBox.classList.add("hidden");
  dialogueBox.classList.remove("blackout-mode");
  dialogueText.textContent = "";

  state.sceneId = "room_return";
  startAmbienceForScene("room_return");
  const returnScene = scenes.room_return;
  stage.style.background = returnScene.fallbackBg;
  setImageSource(sceneBg, returnScene.bg);
  sceneBg.classList.remove("waking-clear");
  sceneBg.classList.add("waking-blur");
  refreshSkullPortrait();
  renderSceneHotspots(returnScene);

  // Set eyelids closed immediately, then drop the pure blackout layer behind them
  eyelidLayer.classList.remove("open", "half", "wide");
  eyelidLayer.classList.add("active", "instant", "closed");
  void eyelidLayer.offsetWidth;
  eyelidLayer.classList.remove("instant");
  whiteFlashLayer.classList.add("bright");
  blackoutLayer.classList.add("instant");
  blackoutLayer.classList.remove("active", "waking");
  void blackoutLayer.offsetWidth;
  blackoutLayer.classList.remove("instant");

  if (!(await waitMs(380, token))) return;

  // Blink 1: eyes crack half-open into blinding white light
  eyelidLayer.classList.remove("closed");
  eyelidLayer.classList.add("half");
  if (!(await waitMs(480, token))) return;

  // Blink shut again briefly
  eyelidLayer.classList.remove("half");
  eyelidLayer.classList.add("closed");
  if (!(await waitMs(320, token))) return;

  // Blink 2: open wider as the bright white glare softens
  whiteFlashLayer.classList.remove("bright");
  eyelidLayer.classList.remove("closed");
  eyelidLayer.classList.add("wide");
  if (!(await waitMs(520, token))) return;

  // Quick drowsy blink shut
  eyelidLayer.classList.remove("wide");
  eyelidLayer.classList.add("closed");
  if (!(await waitMs(220, token))) return;

  // Open eyes fully — focus clears into the white surgical ceiling room
  eyelidLayer.classList.remove("closed");
  eyelidLayer.classList.add("open");
  sceneBg.classList.remove("waking-blur");
  sceneBg.classList.add("waking-clear");
  updateBagButtonVisibility();
  if (!(await waitMs(750, token))) return;

  eyelidLayer.classList.remove("active", "open");
  sceneBg.classList.remove("waking-clear");
  lockDialogueHide = false;

  showRoomReturnDialogue(returnScene);
}

function inspectKeyhole() {
  if (state.sceneId !== "door_closeup" || lockDialogueHide || isBedroomChoiceOpen()) return;

  if (state.flags.doorUnlocked) {
    showDialogue(t("keyholeAlreadyOpen"));
    return;
  }

  if (!hasItem("bedroom_key")) {
    showDialogue(t("keyholeNoKey"));
    return;
  }

  showDialogue(t("keyholeAsk"), [
    {
      label: t("choiceYes"),
      onClick: () => {
        playSfx("unlock");
        state.flags.doorUnlocked = true;
        removeItem("bedroom_key");
        const isWrathDom = getDominantSin()?.key === "wrath";
        showDialogue(
          isWrathDom ? t("keyholeUnlockedWrath") : t("keyholeUnlocked"),
          [],
          isWrathDom ? { sin: "wrath" } : {}
        );
      }
    },
    {
      label: t("choiceNo"),
      variant: "white",
      onClick: () => showDialogue(t("keyholeRefuse"))
    }
  ]);
}

function inspectRamen() {
  if (state.sceneId !== "bedroom_s2" || lockDialogueHide || isBedroomChoiceOpen()) return;

  const isLazy = getSinLevel("sloth") >= RAMEN_SLOTH_THRESHOLD;
  const firstLine = isLazy ? t("ramenLazy") : t("ramenNormal");

  if (state.flags.resolvedRamenChoice) {
    state.flags.ramenRepeatClicks = (state.flags.ramenRepeatClicks || 0) + 1;
    const rep = state.flags.ramenRepeatClicks;
    const dominant = getDominantSin()?.key || null;

    if (rep >= 3) {
      showDialogue(t("ellipsis"));
      return;
    }

    if (dominant === "sloth") {
      showDialogue(rep === 1 ? t("ramenSloth1") : t("ramenSloth2"), [], { sin: "sloth" });
      return;
    }

    if (dominant === "pride") {
      showDialogue(rep === 1 ? t("ramenPride1") : t("ramenPride2"), [], { sin: "pride" });
      return;
    }

    if (dominant === "wrath") {
      showDialogue(rep === 1 ? t("ramenWrath1") : t("ramenWrath2"), [], { sin: "wrath" });
      return;
    }

    showDialogue(firstLine);
    return;
  }

  showDialogue(
    firstLine,
    [{ label: t("choiceContinue"), onClick: () => askRamenOpinion() }],
    { onAdvance: () => askRamenOpinion() }
  );
}

function askRamenOpinion() {
  if (state.sceneId !== "bedroom_s2" || lockDialogueHide || state.flags.resolvedRamenChoice) return;

  showDialogue(t("ramenAsk"), [
    {
      label: t("ramenChoiceFine"),
      variant: "white",
      onClick: () => {
        state.flags.resolvedRamenChoice = true;
        showDialogue(t("ramenReplyFine"));
      }
    },
    {
      label: t("ramenChoicePride"),
      sin: "pride",
      minLevel: 0,
      onClick: () => {
        state.flags.resolvedRamenChoice = true;
        addSin("pride", 1); // Silently raises Pride by +1 (visible only via Z -> Sins)
        showDialogue(t("ramenReplyPride"));
      }
    }
  ]);
}

// Vents: normal lines first, then extra #1 -> repeat line, extra #2 -> sarcasm,
// extra #3 -> "Enough.", extra #4+ -> "..." (nothing else happens).
function inspectVent(side) {
  if (state.sceneId !== "room" || state.flags.eyesClosed) return;

  const alreadyChecked =
    side === "left" ? state.flags.checkedLeftVent : state.flags.checkedRightVent;

  if (!alreadyChecked) {
    if (side === "left") state.flags.checkedLeftVent = true;
    else state.flags.checkedRightVent = true;

    if (state.flags.checkedLeftVent && state.flags.checkedRightVent) {
      showDialogue(t("ventBoth"));
    } else {
      showDialogue(t("ventFirst"));
    }
    return;
  }

  playSfx("vent");
  state.flags.ventExtraChecks += 1;
  const extra = state.flags.ventExtraChecks;

  if (extra === 1) {
    showDialogue(t("ventExtra1"));
  } else if (extra === 2) {
    showDialogue(t("ventExtra2"));
  } else if (extra === 3) {
    showDialogue(t("ventExtra3"));
  } else {
    showDialogue(t("ellipsis"));
  }
}

// Pipes & junction box: same exhaustion rhythm (2 extra clicks -> sarcasm -> "Enough." -> "...")
function inspectPipes(part) {
  if (state.sceneId !== "room" || state.flags.eyesClosed) return;

  if (part === "box") {
    state.flags.checkedJunctionBox = true;
    playSfx("vent");
    state.flags.boxChecks += 1;
    const count = state.flags.boxChecks;

    if (count === 1) {
      showDialogue(t("box1"));
    } else if (count === 2) {
      showDialogue(t("box2"));
    } else if (count === 3) {
      showDialogue(t("box3"));
    } else if (count === 4) {
      showDialogue(t("box4"));
    } else {
      showDialogue(t("ellipsis"));
    }
    return;
  }

  playSfx("vent");
  state.flags.pipeChecks += 1;
  const count = state.flags.pipeChecks;

  if (count === 1) {
    showDialogue(t("pipe1"));
  } else if (count === 2 || count === 3) {
    showDialogue(t("pipe2"));
  } else if (count === 4) {
    showDialogue(t("pipe4"));
  } else if (count === 5) {
    showDialogue(t("pipe5"));
  } else {
    showDialogue(t("ellipsis"));
  }
}

function triggerLampFlash() {
  sceneBg.classList.remove("lamp-flash");
  void sceneBg.offsetWidth; // restart animation on repeated clicks
  sceneBg.classList.add("lamp-flash");
}

function setImageSource(imgEl, src, containerEl = null) {
  const target = containerEl || imgEl;
  if (!src) {
    target.style.display = "none";
    target.classList.add("hidden");
    imgEl.removeAttribute("src");
    return;
  }

  const currentAttr = imgEl.getAttribute("src");
  if (currentAttr === src && imgEl.complete) {
    const ok = imgEl.naturalWidth > 0;
    target.classList.toggle("hidden", !ok);
    if (containerEl) {
      containerEl.style.display = ok ? "flex" : "none";
    } else {
      imgEl.style.display = ok ? "block" : "none";
    }
    return;
  }

  target.classList.add("hidden");
  target.style.display = "none";

  imgEl.onload = () => {
    target.classList.remove("hidden");
    if (containerEl) {
      containerEl.style.display = "flex";
    } else {
      imgEl.style.display = "block";
    }
  };
  imgEl.onerror = () => {
    target.classList.add("hidden");
    target.style.display = "none";
  };
  imgEl.src = src;
}

// Loads the skull portrait matching the strictly leading sin, falling back to skull_head.png
function refreshSkullPortrait() {
  const primarySrc = getCurrentSkullPortrait();
  const fallbackSrc = SKULL_HEAD_IMAGE;
  const reqId = ++skullLoadToken;

  function applyLoaded(src) {
    if (reqId !== skullLoadToken) return;
    if (skullImg.getAttribute("src") !== src) {
      skullImg.src = src;
    }
    skullWrap.classList.remove("hidden");
    skullWrap.style.display = "flex";
  }

  function hidePortrait() {
    if (reqId !== skullLoadToken) return;
    skullWrap.classList.add("hidden");
    skullWrap.style.display = "none";
    skullImg.removeAttribute("src");
  }

  function tryLoad(src, onFail) {
    if (skullImg.getAttribute("src") === src && skullImg.complete && skullImg.naturalWidth > 0) {
      applyLoaded(src);
      return;
    }
    const probe = new Image();
    probe.onload = () => applyLoaded(src);
    probe.onerror = () => {
      if (reqId !== skullLoadToken) return;
      onFail();
    };
    probe.src = src;
  }

  if (primarySrc !== fallbackSrc) {
    tryLoad(primarySrc, () => tryLoad(fallbackSrc, hidePortrait));
  } else {
    tryLoad(fallbackSrc, hidePortrait);
  }
}

function renderSceneHotspots(scene) {
  hotspotsLayer.innerHTML = "";
  let svgEl = null;

  (scene.hotspots || []).forEach((spot) => {
    if (Array.isArray(spot.polygon) && spot.polygon.length >= 3) {
      if (!svgEl) {
        svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svgEl.setAttribute("class", "hotspots-svg");
        svgEl.setAttribute("viewBox", "0 0 100 100");
        svgEl.setAttribute("preserveAspectRatio", "none");
        hotspotsLayer.appendChild(svgEl);
      }

      const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      poly.setAttribute("class", "hotspot-poly");
      poly.setAttribute(
        "points",
        spot.polygon.map(([px, py]) => `${px},${py}`).join(" ")
      );
      if (DEV_MODE) {
        const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.textContent = getHotspotLabel(spot.labelKey);
        poly.appendChild(title);
      }
      poly.addEventListener("click", (e) => {
        if (DEV_MODE && e.shiftKey) return;
        if (isTouchClickSuppressed()) return;
        e.stopPropagation();
        spot.onClick();
      });
      svgEl.appendChild(poly);
      return;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hotspot" + (spot.shape === "circle" ? " circle" : "");
    btn.tabIndex = -1; // Prevent Tab key from outlining hidden objects
    btn.textContent = DEV_MODE ? getHotspotLabel(spot.labelKey) : "";
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.style.width = `${spot.w}%`;
    btn.style.height = `${spot.h}%`;

    btn.addEventListener("click", (e) => {
      if (DEV_MODE && e.shiftKey) return;
      if (isTouchClickSuppressed()) return;
      e.stopPropagation();
      spot.onClick();
    });
    hotspotsLayer.appendChild(btn);
  });
}

function goToScene(sceneId) {
  cancelSequence();

  if (sceneId === "blackout" || (sceneId === "room" && state.flags.eyesClosed)) {
    startBlackoutSequence(true);
    return;
  }

  if (sceneId === "door_blackout") {
    state.sceneId = "door_blackout";
    closeBagOverlay();
    resetBlackoutUI();
    stage.style.background = "#000000";
    setImageSource(sceneBg, "");
    hotspotsLayer.innerHTML = "";
    dialogueBox.classList.add("hidden");
    hideSkullPortraitNow();
    lockDialogueHide = true;
    updateBagButtonVisibility();
    return;
  }

  const scene = scenes[sceneId];
  if (!scene) return;
  state.sceneId = sceneId;
  resetBlackoutUI();

  // Background image with fallback color
  stage.style.background = scene.fallbackBg || "#141418";
  setImageSource(sceneBg, scene.bg);

  // Skull Head portrait inside dialogue box (auto-hides cleanly if file isn't added yet)
  refreshSkullPortrait();

  // Optional speaker text (hidden when empty)
  if (scene.speaker) {
    speakerName.textContent = scene.speaker;
    speakerName.classList.remove("hidden");
  } else {
    speakerName.textContent = "";
    speakerName.classList.add("hidden");
  }

  renderSceneHotspots(scene);
  startAmbienceForScene(sceneId);
  updateBagButtonVisibility();

  if (sceneId === "bedroom_ceiling") {
    if (state.flags.exploringBedroom) {
      goToScene("bedroom");
      return;
    } else if (state.flags.choseGoBackToSleep) {
      showDialogue(t("cantEscapeReality"), [
        {
          label: t("choiceGetUpExplore"),
          onClick: () => getUpAndExplore()
        }
      ]);
    } else if (scene.introKey) {
      showDialogue(t(scene.introKey));
    } else {
      dialogueBox.classList.add("hidden");
    }
    return;
  }

  if (sceneId === "room_return") {
    showRoomReturnDialogue(scene);
    return;
  }

  if (scene.introKey) {
    showDialogue(t(scene.introKey));
  } else {
    dialogueBox.classList.add("hidden");
  }
}

function applyDialogueSinColor(sinKey = null) {
  dialogueText.classList.remove("sin-text-sloth", "sin-text-pride", "sin-text-wrath");
  if (sinKey === "sloth" || sinKey === "pride" || sinKey === "wrath") {
    dialogueText.classList.add(`sin-text-${sinKey}`);
  }
}

function showDialogue(text, actions = [], options = {}) {
  clearInterval(typingTimer);
  typingTimer = null;
  pendingAdvance = options.onAdvance || null;
  dialogueBox.classList.remove("hidden");
  applyDialogueSinColor(options.sin || null);

  const chars = Array.from(text);
  fullCurrentText = text;
  dialogueText.textContent = "";
  dialogueActions.innerHTML = "";
  isTyping = true;

  let i = 0;
  const activeSinTick = options.sin || getDominantSin()?.key || null;
  typingTimer = setInterval(() => {
    const ch = chars[i++];
    dialogueText.textContent += ch;
    playTypeTick(ch, activeSinTick);
    if (i >= chars.length) finishTyping();
  }, 26);

  appendDialogueButtons(actions);
}

function finishTyping() {
  clearInterval(typingTimer);
  typingTimer = null;
  dialogueText.textContent = fullCurrentText;
  isTyping = false;
}

// Click dialogue box once to skip typing; if a follow-up line is queued, advance to it;
// otherwise hide the box so lower pipes/box are clear to click (never hides during blackout).
dialogueBox.addEventListener("click", (e) => {
  if (isTouchClickSuppressed()) return;
  e.stopPropagation();
  if (lockDialogueHide) return;

  if (isTyping) {
    finishTyping();
  } else if (pendingAdvance) {
    const next = pendingAdvance;
    pendingAdvance = null;
    next();
  } else if (dialogueActions.children.length === 0) {
    dialogueBox.classList.add("hidden");
  }
});

// Coordinate picker (Shift + Click while DEV_MODE = true, check browser Console)
stage.addEventListener("click", (e) => {
  if (!DEV_MODE || !e.shiftKey) return;
  const rect = stage.getBoundingClientRect();
  const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
  const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
  console.log(`Stage coordinates -> x: ${x}, y: ${y}`);
});

// Toggle menu with the Z key (works with z/Z and non-English layouts, ignores Ctrl/Cmd/Alt shortcuts)
function showMenuMainView() {
  menuSinsView.classList.add("hidden");
  menuMainView.classList.remove("hidden");
}

function showMenuSinsView() {
  menuStatus.textContent = "";
  renderSinsList();
  menuMainView.classList.add("hidden");
  menuSinsView.classList.remove("hidden");
}

function togglePauseMenu() {
  if (!titleScreen.classList.contains("hidden") || !introNotice.classList.contains("hidden")) return;
  closeBagOverlay();
  menuStatus.textContent = "";
  showMenuMainView();
  pauseMenu.classList.toggle("hidden");
}

window.addEventListener("keydown", (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if ((e.key && e.key.toLowerCase() === "z") || e.code === "KeyZ") {
    togglePauseMenu();
  }
});

// Mobile two-finger tap opens/closes the Pause Menu (same as Z key on desktop)
const TWO_FINGER_MAX_MS = 500;
const TWO_FINGER_MAX_MOVE_PX = 28;
let twoFingerState = null;
let suppressClickUntil = 0;

function isTouchClickSuppressed() {
  return Date.now() < suppressClickUntil;
}

window.addEventListener("touchstart", (e) => {
  if (!titleScreen.classList.contains("hidden")) return;

  if (e.touches.length === 2) {
    const t0 = e.touches[0];
    const t1 = e.touches[1];
    twoFingerState = {
      startTime: Date.now(),
      moved: false,
      points: new Map([
        [t0.identifier, { x: t0.clientX, y: t0.clientY }],
        [t1.identifier, { x: t1.clientX, y: t1.clientY }]
      ])
    };
    suppressClickUntil = Date.now() + 500;
  } else if (e.touches.length > 2) {
    twoFingerState = null;
    suppressClickUntil = Date.now() + 500;
  }
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  if (!twoFingerState) return;
  if (e.cancelable) e.preventDefault();

  for (let i = 0; i < e.touches.length; i += 1) {
    const touch = e.touches[i];
    const start = twoFingerState.points.get(touch.identifier);
    if (!start) continue;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.hypot(dx, dy) > TWO_FINGER_MAX_MOVE_PX) {
      twoFingerState.moved = true;
    }
  }
}, { passive: false });

window.addEventListener("touchend", (e) => {
  if (!twoFingerState) return;

  if (e.touches.length === 0) {
    const elapsed = Date.now() - twoFingerState.startTime;
    const wasCleanTap = !twoFingerState.moved && elapsed <= TWO_FINGER_MAX_MS;
    twoFingerState = null;
    suppressClickUntil = Date.now() + 450;

    if (wasCleanTap && titleScreen.classList.contains("hidden")) {
      togglePauseMenu();
    }
  }
}, { passive: true });

window.addEventListener("touchcancel", () => {
  twoFingerState = null;
}, { passive: true });

document.getElementById("touch-menu-btn").addEventListener("click", togglePauseMenu);
document.getElementById("btn-resume").addEventListener("click", togglePauseMenu);
document.getElementById("btn-sins").addEventListener("click", showMenuSinsView);
document.getElementById("btn-sins-back").addEventListener("click", showMenuMainView);

// Title screen buttons
const introNotice = document.getElementById("intro-notice");

document.getElementById("btn-start").addEventListener("click", () => {
  ensureAudioContext();
  playSfx("uiClick");
  titleStatus.textContent = "";
  state = createDefaultState();
  closeBagOverlay();
  titleScreen.classList.add("hidden");
  introNotice.classList.remove("hidden");
});

document.getElementById("btn-notice-start").addEventListener("click", () => {
  ensureAudioContext();
  playSfx("uiClick");
  introNotice.classList.add("hidden");
  goToScene(state.sceneId);
  updateBagButtonVisibility();
});

document.getElementById("btn-title-load").addEventListener("click", () => {
  if (loadFromBrowser()) {
    titleStatus.textContent = "";
    titleScreen.classList.add("hidden");
    closeBagOverlay();
    updateBagButtonVisibility();
  } else {
    titleStatus.textContent = t("statusNoSaveBrowser");
  }
});

// Quick save / load using localStorage
document.getElementById("btn-save").addEventListener("click", () => {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    menuStatus.textContent = t("statusSaved");
  } catch {
    menuStatus.textContent = t("statusSaveError");
  }
});

function loadFromBrowser() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.sceneId || !scenes[parsed.sceneId]) return false;
    state = normalizeState(parsed);
    goToScene(state.sceneId);
    return true;
  } catch {
    return false;
  }
}

document.getElementById("btn-load").addEventListener("click", () => {
  if (loadFromBrowser()) {
    menuStatus.textContent = t("statusLoaded");
    pauseMenu.classList.add("hidden");
  } else {
    menuStatus.textContent = t("statusNoSave");
  }
});

// Export save file (.json)
document.getElementById("btn-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "save.json";
  a.click();
  URL.revokeObjectURL(url);
  menuStatus.textContent = t("statusExported");
});

// Import save file (.json)
document.getElementById("input-import").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || !parsed.sceneId || !scenes[parsed.sceneId]) throw new Error();
      state = normalizeState(parsed);
      goToScene(state.sceneId);
      pauseMenu.classList.add("hidden");
    } catch {
      menuStatus.textContent = t("statusInvalidSave");
    } finally {
      e.target.value = "";
    }
  };
  reader.readAsText(file);
});

// Exit to title screen
document.getElementById("btn-exit").addEventListener("click", () => {
  cancelSequence();
  resetBlackoutUI();
  titleStatus.textContent = "";
  dialogueBox.classList.add("hidden");
  showMenuMainView();
  pauseMenu.classList.add("hidden");
  closeBagOverlay();
  stopAmbience();
  titleScreen.classList.remove("hidden");
  updateBagButtonVisibility();
});


// =====================================================================
// Procedural Web Audio API Engine (no external audio files required)
// =====================================================================
const DEFAULT_AUDIO_SETTINGS = {
  master: 70,
  sfx: 80,
  ambience: 55,
  muted: false
};

function loadAudioSettings() {
  try {
    const raw = localStorage.getItem(AUDIO_SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_AUDIO_SETTINGS };
    const parsed = JSON.parse(raw);
    const clamp = (v, fb) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : fb;
    };
    return {
      master: clamp(parsed.master, DEFAULT_AUDIO_SETTINGS.master),
      sfx: clamp(parsed.sfx, DEFAULT_AUDIO_SETTINGS.sfx),
      ambience: clamp(parsed.ambience, DEFAULT_AUDIO_SETTINGS.ambience),
      muted: Boolean(parsed.muted)
    };
  } catch {
    return { ...DEFAULT_AUDIO_SETTINGS };
  }
}

let audioSettings = loadAudioSettings();
let audioCtx = null;
let masterGain = null;
let sfxGain = null;
let ambGain = null;
let ambNodes = [];
let currentAmbMode = null;
let lastTypeTickAt = 0;

function saveAudioSettings() {
  try {
    localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(audioSettings));
  } catch {
    // ignore storage errors
  }
}

function ensureAudioContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    sfxGain = audioCtx.createGain();
    ambGain = audioCtx.createGain();
    sfxGain.connect(masterGain);
    ambGain.connect(masterGain);
    masterGain.connect(audioCtx.destination);
    applyAudioVolumes();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function applyAudioVolumes() {
  if (!audioCtx || !masterGain || !sfxGain || !ambGain) return;
  const now = audioCtx.currentTime;
  const m = audioSettings.muted ? 0 : audioSettings.master / 100;
  const s = audioSettings.sfx / 100;
  const a = audioSettings.ambience / 100;
  masterGain.gain.setTargetAtTime(m, now, 0.04);
  sfxGain.gain.setTargetAtTime(s, now, 0.04);
  ambGain.gain.setTargetAtTime(a * 0.22, now, 0.08);
}

function stopAmbience() {
  ambNodes.forEach((node) => {
    try {
      if (typeof node.stop === "function") node.stop();
      node.disconnect();
    } catch {
      // ignore
    }
  });
  ambNodes = [];
  currentAmbMode = null;
}

function createNoiseBuffer(ctx, durationSec = 2) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function startAmbienceForScene(sceneId) {
  const ctx = ensureAudioContext();
  if (!ctx) return;

  let mode = "bedroom";
  if (sceneId === "room" || sceneId === "room_return" || sceneId === "full_room" || sceneId === "white_door_closeup") mode = "room";
  else if (sceneId === "blackout" || sceneId === "door_blackout" || sceneId === "white_door_blackout") mode = "blackout";
  else mode = "bedroom";

  if (mode === currentAmbMode) return;
  stopAmbience();
  currentAmbMode = mode;

  if (mode === "room") {
    // Cold surgical fluorescent hum + soft air vent hiss
    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.value = 60;
    const g1 = ctx.createGain();
    g1.gain.value = 0.22;
    osc1.connect(g1).connect(ambGain);
    osc1.start();

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.value = 120;
    const g2 = ctx.createGain();
    g2.gain.value = 0.06;
    osc2.connect(g2).connect(ambGain);
    osc2.start();

    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 2.5);
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 950;
    filter.Q.value = 0.8;
    const gn = ctx.createGain();
    gn.gain.value = 0.05;
    noise.connect(filter).connect(gn).connect(ambGain);
    noise.start();

    ambNodes.push(osc1, g1, osc2, g2, noise, filter, gn);
  } else if (mode === "bedroom") {
    // Quiet dark bedroom room tone
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 52;
    const g = ctx.createGain();
    g.gain.value = 0.14;
    osc.connect(g).connect(ambGain);
    osc.start();

    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 3);
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;
    const gn = ctx.createGain();
    gn.gain.value = 0.07;
    noise.connect(filter).connect(gn).connect(ambGain);
    noise.start();

    ambNodes.push(osc, g, noise, filter, gn);
  } else {
    // Deep minimal drone during blackout
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 42;
    const g = ctx.createGain();
    g.gain.value = 0.16;
    osc.connect(g).connect(ambGain);
    osc.start();
    ambNodes.push(osc, g);
  }
}

function playTypeTick(char, sinKey = null) {
  if (!char || /[\s.…،,!?]/.test(char)) return;
  const nowMs = Date.now();
  if (nowMs - lastTypeTickAt < 38) return;
  lastTypeTickAt = nowMs;

  const ctx = ensureAudioContext();
  if (!ctx || audioSettings.muted || audioSettings.master === 0 || audioSettings.sfx === 0) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  let baseFreq = 260;
  let wave = "triangle";
  if (sinKey === "wrath") {
    baseFreq = 165;
    wave = "sawtooth";
  } else if (sinKey === "sloth") {
    baseFreq = 195;
    wave = "sine";
  } else if (sinKey === "pride") {
    baseFreq = 320;
    wave = "triangle";
  }

  osc.type = wave;
  osc.frequency.setValueAtTime(baseFreq + (Math.random() * 24 - 12), now);
  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);

  osc.connect(gain).connect(sfxGain);
  osc.start(now);
  osc.stop(now + 0.05);
}

function playSfx(name) {
  const ctx = ensureAudioContext();
  if (!ctx || audioSettings.muted || audioSettings.master === 0 || audioSettings.sfx === 0) return;
  const now = ctx.currentTime;

  if (name === "uiClick") {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.05);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g).connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.06);
  } else if (name === "lamp") {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(185, now + 0.14);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g).connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.19);
  } else if (name === "vent") {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g).connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.11);
  } else if (name === "drawer") {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.32);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(290, now);
    filter.frequency.linearRampToValueAtTime(180, now + 0.25);
    filter.Q.value = 1.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.26, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    noise.connect(filter).connect(g).connect(sfxGain);
    noise.start(now);
    noise.stop(now + 0.31);
  } else if (name === "itemPickup") {
    [523.25, 659.25].forEach((freq, idx) => {
      const t0 = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.16, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
      osc.connect(g).connect(sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    });
  } else if (name === "kick") {
    // Heavy low-end door thud
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.24);
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g).connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);

    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.16);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 500;
    const gn = ctx.createGain();
    gn.gain.setValueAtTime(0.32, now);
    gn.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    noise.connect(filter).connect(gn).connect(sfxGain);
    noise.start(now);
    noise.stop(now + 0.16);
  } else if (name === "unlock") {
    [740, 1020].forEach((freq, idx) => {
      const t0 = now + idx * 0.12;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.09, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.08);
      osc.connect(g).connect(sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.09);
    });
  } else if (name === "doorCreak") {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.linearRampToValueAtTime(215, now + 0.55);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 420;
    filter.Q.value = 6;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.1);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    osc.connect(filter).connect(g).connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.68);
  } else if (name === "footsteps") {
    // 4 approaching wooden floorboard footsteps (subtle left/right pitch & rising volume)
    const steps = [
      { delay: 0.0,  freq: 112, gain: 0.14 },
      { delay: 0.42, freq: 98,  gain: 0.19 },
      { delay: 0.84, freq: 108, gain: 0.25 },
      { delay: 1.24, freq: 94,  gain: 0.30 }
    ];
    steps.forEach(({ delay, freq, gain }) => {
      const t0 = now + delay;
      // Low wooden heel thump
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.11);
      g.gain.setValueAtTime(gain, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.13);
      osc.connect(g).connect(sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.14);

      // Subtle floorboard scrape / shoe contact texture
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 0.09);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = freq * 4.2;
      filter.Q.value = 1.8;
      const gn = ctx.createGain();
      gn.gain.setValueAtTime(gain * 0.45, t0);
      gn.gain.exponentialRampToValueAtTime(0.001, t0 + 0.085);
      noise.connect(filter).connect(gn).connect(sfxGain);
      noise.start(t0);
      noise.stop(t0 + 0.09);
    });
  }
}

// Settings UI DOM refs & sync
const menuSettingsView = document.getElementById("menu-settings-view");
const inputVolume = document.getElementById("input-volume");
const inputSfxVolume = document.getElementById("input-sfx-volume");
const inputAmbVolume = document.getElementById("input-amb-volume");
const volumeValue = document.getElementById("volume-value");
const sfxVolumeValue = document.getElementById("sfx-volume-value");
const ambVolumeValue = document.getElementById("amb-volume-value");
const btnToggleMute = document.getElementById("btn-toggle-mute");
const btnSettings = document.getElementById("btn-settings");
const btnSettingsBack = document.getElementById("btn-settings-back");
const btnSettingsTest = document.getElementById("btn-settings-test");

function syncAudioSettingsUI() {
  inputVolume.value = String(audioSettings.master);
  inputSfxVolume.value = String(audioSettings.sfx);
  inputAmbVolume.value = String(audioSettings.ambience);
  volumeValue.textContent = `${audioSettings.master}%`;
  sfxVolumeValue.textContent = `${audioSettings.sfx}%`;
  ambVolumeValue.textContent = `${audioSettings.ambience}%`;
  btnToggleMute.textContent = audioSettings.muted ? t("btnUnmuteAll") : t("btnMuteAll");
  btnToggleMute.classList.toggle("muted", audioSettings.muted);
}

function showMenuSettingsView() {
  menuStatus.textContent = "";
  syncAudioSettingsUI();
  menuMainView.classList.add("hidden");
  menuSinsView.classList.add("hidden");
  menuSettingsView.classList.remove("hidden");
}

btnSettings.addEventListener("click", () => {
  ensureAudioContext();
  playSfx("uiClick");
  showMenuSettingsView();
});

btnSettingsBack.addEventListener("click", () => {
  playSfx("uiClick");
  showMenuMainView();
});

btnSettingsTest.addEventListener("click", () => {
  ensureAudioContext();
  playSfx("itemPickup");
});

inputVolume.addEventListener("input", () => {
  audioSettings.master = Number(inputVolume.value);
  if (audioSettings.master > 0 && audioSettings.muted) audioSettings.muted = false;
  saveAudioSettings();
  applyAudioVolumes();
  syncAudioSettingsUI();
});

inputSfxVolume.addEventListener("input", () => {
  audioSettings.sfx = Number(inputSfxVolume.value);
  saveAudioSettings();
  applyAudioVolumes();
  syncAudioSettingsUI();
});

inputAmbVolume.addEventListener("input", () => {
  audioSettings.ambience = Number(inputAmbVolume.value);
  saveAudioSettings();
  applyAudioVolumes();
  syncAudioSettingsUI();
});

btnToggleMute.addEventListener("click", () => {
  audioSettings.muted = !audioSettings.muted;
  saveAudioSettings();
  applyAudioVolumes();
  syncAudioSettingsUI();
  if (!audioSettings.muted) playSfx("uiClick");
});

// Unlock Web Audio on first user interaction anywhere in the game
window.addEventListener("pointerdown", () => {
  ensureAudioContext();
}, { once: true });

// Keep settings view hidden when returning to main menu
const _origShowMenuMainView = showMenuMainView;
showMenuMainView = function () {
  menuSettingsView.classList.add("hidden");
  _origShowMenuMainView();
};

// Apply initial audio UI state
syncAudioSettingsUI();

// Apply initial language on page load
applyLanguage();
