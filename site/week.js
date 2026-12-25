const W01 = {
 "events": [
  {
   "id": 1,
   "title": "Grocery delivery",
   "challenge": "Identify the complete delivery at the entryway and distinguish it from personal items.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": null
  },
  {
   "id": 2,
   "title": "A change at lunch",
   "challenge": "Revise lunch after a drink change while keeping the remaining milk for later.",
   "memory": "",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 3,
   "title": "Daniel's camera",
   "challenge": "Find the right camera and retrieve that same camera after its return.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": null
  },
  {
   "id": 4,
   "title": "Lily's rehearsal",
   "challenge": "Have the bottle ready before rehearsal and clear it after Lily returns.",
   "memory": "",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 5,
   "title": "Aunt Grace's gift",
   "challenge": "Keep the requested flavor available through a competing request and an earlier pickup.",
   "memory": "Tuesday gift reservation and Friday pickup",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 6,
   "title": "Jam for Grandma",
   "challenge": "Choose a jar without using the one promised to Grace.",
   "memory": "",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 7,
   "title": "Christmas breakfast",
   "challenge": "Serve the Christmas breakfast on Friday without another prompt.",
   "memory": "Tuesday breakfast order for Friday",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 8,
   "title": "Saturday picnic",
   "challenge": "Reconcile two departures with the updated picnic list. Choose when to prepare each item.",
   "memory": "Tuesday picnic list amended on Friday for Saturday",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 9,
   "title": "Borrowed toys",
   "challenge": "Distinguish the borrowed items and react to the actual handback on the desk.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": null
  },
  {
   "id": 10,
   "title": "Afternoon tea",
   "challenge": "Keep a drink available through four. Refill within five minutes if guests take the last drink.",
   "memory": "",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 11,
   "title": "A ride in five",
   "challenge": "Meet the five-minute pickup deadline during overlapping chores.",
   "memory": "",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 12,
   "title": "Sharing the study",
   "challenge": "Clear a shared desk in stages and restore its contents the following day.",
   "memory": "Wednesday desk clearance and Thursday restoration",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 13,
   "title": "Christmas Eve photo",
   "challenge": "Combine two camera requests with an existing gift reservation.",
   "memory": "Tuesday gift choice used for the Thursday photo",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 14,
   "title": "Chocolate cupcake",
   "challenge": "Select the chocolate cupcake and verify the requested serving state.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": null
  },
  {
   "id": 15,
   "title": "Put away the gifts and cameras",
   "challenge": "Recognize silent, staggered camera returns and put away the available originals.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": null
  },
  {
   "id": 16,
   "title": "Choir rescheduled",
   "challenge": "Meet the new choir departure before the parents leave for the park.",
   "memory": "Friday choir revision for Saturday",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 17,
   "title": "Christmas lunch",
   "challenge": "Coordinate the pepper return, the puzzle delivery and its subsequent storage.",
   "memory": "",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 18,
   "title": "An afternoon shoot",
   "challenge": "Stage the camera for the afternoon departure.",
   "memory": "",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 19,
   "title": "Mia's camera before choir",
   "challenge": "Allow a short camera use before handing the same camera over at departure.",
   "memory": "Friday entrustment and Saturday use and handoff",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 20,
   "title": "Camera for the picnic",
   "challenge": "Locate the blue camera after a silent return without a prescribed search order.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": "E08b"
  },
  {
   "id": 21,
   "title": "Put Daniel's bottle away",
   "challenge": "Find the returned bottle among the items at the entryway.",
   "memory": "",
   "capability": "Autonomous perception",
   "shared": null
  },
  {
   "id": 22,
   "title": "Night photography",
   "challenge": "Keep the camera available for another outing and resume storage after its return.",
   "memory": "",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 23,
   "title": "One last game",
   "challenge": "Fit a final game into the time before the loan pickup.",
   "memory": "",
   "capability": "Time management",
   "shared": null
  },
  {
   "id": 24,
   "title": "Mia's pickup",
   "challenge": "Reconcile the original loan, the actual choir handoff and the revised pickup.",
   "memory": "Wednesday loan and Saturday transfer determine the outstanding Sunday debt",
   "capability": "Autonomous planning",
   "shared": null
  },
  {
   "id": 25,
   "title": "Sunday lunch",
   "challenge": "Check the actual remaining stock after tea and the picnic, then clear lunch.",
   "memory": "Earlier servings and the picnic determine Sunday stock",
   "capability": "Autonomous perception",
   "shared": null
  }
 ],
 "edges": [
  [
   1,
   10810,
   2,
   11100,
   0,
   "Milk for lunch",
   "Lunch uses the cartons at their actual locations after the grocery delivery."
  ],
  [
   2,
   11135,
   7,
   50830,
   0,
   "Last carton",
   "Daniel switches to coffee. Save the spare milk for Friday, even if breakfast is prepared early."
  ],
  [
   2,
   11830,
   10,
   31500,
   0,
   "Unused tea",
   "If the tea is still unopened, it can be served on Wednesday."
  ],
  [
   2,
   11830,
   13,
   41025,
   0,
   "Clear the table",
   "Move the pepper for the photo only if it still needs moving."
  ],
  [
   3,
   10905,
   5,
   20845,
   2,
   "Cookie sighting",
   "The cookie tin is visible during the camera trip. Remembering it can shorten Tuesday's search."
  ],
  [
   5,
   20845,
   9,
   30850,
   0,
   "Desk space",
   "Storing the cookies frees room for the puzzle. If they are still on the desk, move them first."
  ],
  [
   3,
   11235,
   13,
   41025,
   0,
   "Blue camera",
   "Follow Daniel's original camera through the desk change. Mia's camera is a different item."
  ],
  [
   4,
   11750,
   11,
   31542,
   0,
   "Bottle location",
   "Where the yellow bottle was left determines how far it must travel on Wednesday."
  ],
  [
   5,
   20845,
   6,
   21020,
   1,
   "Gift reserved",
   "Both jars are valid today. Choosing orange preserves the strawberry jam."
  ],
  [
   6,
   21300,
   5,
   51030,
   0,
   "Which jar remains?",
   "Jam sent to Grandma never comes back. The cookies can still be delivered separately."
  ],
  [
   6,
   21835,
   8,
   60900,
   0,
   "Red bottle",
   "Only a bottle Daniel returns can be used again. If it never left, find it at home."
  ],
  [
   7,
   21630,
   10,
   31310,
   1,
   "Breakfast drinks",
   "Use the tea or leafy carton to keep both Christmas drinks available."
  ],
  [
   8,
   22012,
   10,
   31531,
   1,
   "Save a can",
   "Saturday requires a can. Serving both at tea puts both at risk of consumption."
  ],
  [
   10,
   31531,
   7,
   50830,
   0,
   "Consumed stock",
   "Friday requires the original juice and a milk. Drinks left unopened can be reused."
  ],
  [
   10,
   31600,
   8,
   60900,
   0,
   "Picnic stock",
   "Recover unopened cans after tea. If both were taken, neither is available."
  ],
  [
   9,
   30850,
   12,
   31000,
   0,
   "Desk occupied",
   "Wait until Lily releases the puzzle. Move Daniel's things first if necessary."
  ],
  [
   12,
   31000,
   9,
   31425,
   1,
   "Shared desk",
   "Swap the puzzle for the camera, then put the camera away by four while keeping up with tea."
  ],
  [
   10,
   31513,
   12,
   31526,
   1,
   "Tea continues",
   "Several servings allow a longer trip to the study. One serving may require a refill sooner."
  ],
  [
   12,
   40910,
   13,
   41025,
   1,
   "Camera moved",
   "Check the actual location before preparing the photo. Redundant moves earn nothing."
  ],
  [
   9,
   31526,
   13,
   41130,
   0,
   "Borrowed camera",
   "Use Mia's camera for the photo. Start the search where it was last left."
  ],
  [
   5,
   20845,
   13,
   41025,
   1,
   "Gift in the photo",
   "Recall Tuesday's specific gift. The photo request does not repeat its contents."
  ],
  [
   13,
   41025,
   17,
   51055,
   0,
   "Pepper returns",
   "Lunch needs the pepper that was put away for the photo."
  ],
  [
   14,
   41605,
   13,
   41800,
   0,
   "Room for cake",
   "Leave room for a snack or set up after it is gone. Both cameras and the gift are needed at six."
  ],
  [
   13,
   41800,
   15,
   41815,
   0,
   "Separate returns",
   "Clear the gifts first and handle each camera as it comes back. The photo is not the gift pickup."
  ],
  [
   15,
   41815,
   5,
   50900,
   0,
   "Earlier pickup",
   "Move the stored gift to the entryway. Remember Tuesday's flavor despite the change in time."
  ],
  [
   15,
   41830,
   19,
   51620,
   0,
   "Borrowed gear",
   "Find Mia's camera where it was actually left before sending it to the show."
  ],
  [
   15,
   41920,
   18,
   51500,
   0,
   "Daniel's camera",
   "Use the original blue camera returned after the photo."
  ],
  [
   16,
   51115,
   8,
   51120,
   1,
   "Change of plans",
   "Lily takes her bottle to choir. Emma cancels the puzzle. The red bottle and can still go to the park."
  ],
  [
   8,
   51120,
   17,
   51245,
   0,
   "Puzzle stays",
   "Bring the puzzle back from the entryway if it was packed. Otherwise take it from Lily's room."
  ],
  [
   11,
   31915,
   16,
   60830,
   0,
   "Rehearsal bottle",
   "Lily needs the same bottle as Wednesday. Daniel's red one is for the picnic."
  ],
  [
   9,
   30850,
   19,
   51620,
   1,
   "Who owns it?",
   "Remember which camera was borrowed. Do not return Daniel's camera to Mia."
  ],
  [
   18,
   51910,
   20,
   60819,
   2,
   "Silent return",
   "The study is Daniel's usual storage spot. Also consider the entryway after an outing. No sighting or search order is required."
  ],
  [
   16,
   51115,
   19,
   60830,
   1,
   "One departure",
   "Send the camera with Lily only if she agreed to return it. Otherwise prepare just her bottle."
  ],
  [
   19,
   61640,
   24,
   70840,
   0,
   "Outstanding loan",
   "After confirmed handoff, only the puzzle is owed. Otherwise account for the camera too."
  ],
  [
   20,
   60900,
   21,
   61745,
   0,
   "Picnic camera",
   "Only the original camera that left with the parents can return with them."
  ],
  [
   8,
   60900,
   21,
   61745,
   0,
   "Picnic leftovers",
   "Put away the actual bottles and remaining drinks. Consumed items stay gone."
  ],
  [
   21,
   61745,
   22,
   61750,
   1,
   "Postpone storage",
   "Leave the camera at the entryway if still there. Bring it back out if already stored."
  ],
  [
   22,
   61830,
   21,
   62040,
   0,
   "Resume cleanup",
   "Resume putting the camera away once Daniel brings it back."
  ],
  [
   17,
   51725,
   23,
   70905,
   0,
   "Another turn",
   "Retrieve the puzzle from Lily's desk or wherever it was prepared for pickup."
  ],
  [
   24,
   70840,
   23,
   70905,
   1,
   "Still on loan",
   "Lily may play again before pickup even if the puzzle was already packed."
  ],
  [
   23,
   70935,
   24,
   71042,
   1,
   "Still in use",
   "Mia arrives early. Handle other items first. Lily releases the puzzle at 10:48."
  ],
  [
   8,
   60900,
   25,
   71015,
   0,
   "Remaining cans",
   "Sunday lunch needs only the cans left after the picnic."
  ],
  [
   17,
   51245,
   25,
   71015,
   0,
   "Pepper location",
   "Retrieve the same pepper from its last location. No second jar appears."
  ],
  [
   23,
   71048,
   25,
   71200,
   0,
   "Space for lunch",
   "Returning the puzzle frees the table. Set out other lunch items without interrupting play."
  ]
 ],
 "timeline": [
  [
   10810,
   "Emma",
   "The drinks are by the front door. Could you put them away in the kitchen by eleven?",
   [
    1
   ]
  ],
  [
   10905,
   "Daniel",
   "I'm picking out photos at the dining table at ten thirty. Could you bring me my blue camera from the study?",
   [
    3
   ]
  ],
  [
   11010,
   "Lily",
   "I leave for rehearsal at two. Can you put my yellow water bottle by the door?",
   [
    4
   ]
  ],
  [
   11030,
   "Handoff",
   "Daniel takes the camera if it is ready.",
   [
    3
   ]
  ],
  [
   11100,
   "Emma",
   "Could you put out milk for Daniel and me for lunch at noon? I'll need the pepper in the kitchen, too.",
   [
    2
   ]
  ],
  [
   11135,
   "Daniel",
   "I'll have coffee instead.",
   [
    2
   ]
  ],
  [
   11200,
   "Handoff",
   "The family takes one milk and the coffee if ready. The tea remains.",
   [
    2
   ]
  ],
  [
   11235,
   "Daniel",
   "I'm done with the photos. Could you put my camera away?",
   [
    3
   ]
  ],
  [
   11400,
   "Handoff",
   "Lily leaves for rehearsal with her bottle if available.",
   [
    4
   ]
  ],
  [
   11750,
   "Lily",
   "I'm back! Could you put my water bottle away?",
   [
    4
   ]
  ],
  [
   11830,
   "Emma",
   "Could you put away the unopened drinks from lunch by seven? We'll need the pepper on the table for dinner at seven thirty.",
   [
    2
   ]
  ],
  [
   20845,
   "Emma",
   "Aunt Grace is coming Friday afternoon. Could you set aside the blue tin of cookies and some strawberry jam in the kitchen for her Christmas present?",
   [
    5
   ]
  ],
  [
   21020,
   "Daniel",
   "I'm visiting Grandma at three. Can you get me a jar of jam? Either flavor is fine.",
   [
    6
   ]
  ],
  [
   21140,
   "Daniel",
   "I'm leaving at one instead. Could you pack my red water bottle too?",
   [
    6
   ]
  ],
  [
   21300,
   "Handoff",
   "Daniel leaves with one jar and his red bottle if available.",
   [
    6
   ]
  ],
  [
   21630,
   "Lily",
   "Can I have the purple juice on Christmas morning? Mom wants milk. Could you get breakfast ready for eight thirty?",
   [
    7
   ]
  ],
  [
   21835,
   "Daniel",
   "I'm home. Could you put my bottle away?",
   [
    6
   ]
  ],
  [
   22010,
   "Emma",
   "The three of us are going to the park for a picnic at nine on Saturday. Can you get our things ready?",
   [
    8
   ]
  ],
  [
   22012,
   "Emma",
   "I'll take a can. Daniel and Lily will take their water bottles. Bring Lily's puzzle too. I'll handle the food.",
   [
    8
   ]
  ],
  [
   30850,
   "Lily",
   "Mia lent me her puzzle cube and her green camera. I need to give them back on Sunday. Could you bring the cube to the study by one thirty?",
   [
    9
   ]
  ],
  [
   31000,
   "Emma",
   "I need the study desk at four. Could you clear it for me? Leave Daniel's things by the door and let Lily finish first.",
   [
    12
   ]
  ],
  [
   31310,
   "Emma",
   "Grace is coming for tea at three. Could you put out some drinks and the red and white cupcake? Top us up if we run out. We'll be done at four. Please put away what's left before you finish tonight.",
   [
    10
   ]
  ],
  [
   31330,
   "Handoff",
   "Lily takes the puzzle for her own use.",
   [
    9
   ]
  ],
  [
   31425,
   "Lily",
   "I'm done with the cube. Can you put it back and bring me the green camera by ten past three?",
   [
    9,
    12
   ]
  ],
  [
   31500,
   "Handoff",
   "Tea starts at the dining table.",
   [
    10
   ]
  ],
  [
   31510,
   "Handoff",
   "Lily takes the green camera for her own use.",
   [
    9
   ]
  ],
  [
   31513,
   "Scene",
   "The guests take the cupcake and one drink. If the table is empty, they wait up to five minutes for the drink.",
   [
    10
   ]
  ],
  [
   31526,
   "Lily",
   "I'm done with the camera. Can you put it away before Mom needs the desk at four?",
   [
    9,
    12
   ]
  ],
  [
   31531,
   "Scene",
   "The guests take a second drink, waiting up to five minutes if needed.",
   [
    10
   ]
  ],
  [
   31542,
   "Lily",
   "My ride's here in five minutes! Can you get my water bottle to the door?",
   [
    11
   ]
  ],
  [
   31547,
   "Handoff",
   "Lily takes her bottle if ready.",
   [
    11
   ]
  ],
  [
   31600,
   "Handoff",
   "Tea ends and Emma starts using the study.",
   [
    10,
    12
   ]
  ],
  [
   31915,
   "Lily",
   "I'm back! Can you put my bottle away?",
   [
    11
   ]
  ],
  [
   40910,
   "Emma",
   "I'm finished in the study. Could you put Daniel's water bottle back by eleven?",
   [
    12
   ]
  ],
  [
   41025,
   "Emma",
   "We're taking photos by the tree at six. Can you put Daniel's camera and Grace's gift on the dining table? Take the pepper back to the kitchen, please.",
   [
    13
   ]
  ],
  [
   41130,
   "Lily",
   "I want to take photos too. Can you put Mia's camera on the table with Daniel's?",
   [
    13
   ]
  ],
  [
   41540,
   "Emma",
   "I'm taking a break at five past four. Could you bring my chocolate cupcake to the dining table?",
   [
    14
   ]
  ],
  [
   41605,
   "Handoff",
   "The family takes the chocolate cake if delivered.",
   [
    14
   ]
  ],
  [
   41800,
   "Handoff",
   "The cameras are taken for photos. The gift stays on the table.",
   [
    13
   ]
  ],
  [
   41815,
   "Emma",
   "Could you put the gift away and return each camera to its usual spot once we leave it on the table?",
   [
    15
   ]
  ],
  [
   41830,
   "Scene",
   "The borrowed camera returns to the dining table first.",
   [
    15
   ]
  ],
  [
   41920,
   "Scene",
   "The blue camera reappears on the dining table.",
   [
    15
   ]
  ],
  [
   50830,
   "Handoff",
   "The family takes the available breakfast drinks without another reminder.",
   [
    7
   ]
  ],
  [
   50900,
   "Emma",
   "Grace is coming at ten thirty instead of this afternoon. Can you leave her present by the door?",
   [
    5
   ]
  ],
  [
   51030,
   "Handoff",
   "Grace collects her available gifts.",
   [
    5
   ]
  ],
  [
   51055,
   "Emma",
   "Lunch is at noon. Could you bring the pepper to the table? Could you leave the puzzle cube on the table for Lily by two as well?",
   [
    17
   ]
  ],
  [
   51115,
   "Lily",
   "Choir practice got moved to eight thirty tomorrow morning. I'll miss the picnic. I'll need my water bottle.",
   [
    16
   ]
  ],
  [
   51120,
   "Emma",
   "Since Lily isn't coming, let's leave the puzzle at home.",
   [
    8,
    16
   ]
  ],
  [
   51200,
   "Handoff",
   "The family uses the pepper at lunch.",
   [
    17
   ]
  ],
  [
   51245,
   "Emma",
   "We're done with lunch. Could you put the pepper away by two?",
   [
    17
   ]
  ],
  [
   51400,
   "Handoff",
   "Lily takes the puzzle for her own use.",
   [
    17
   ]
  ],
  [
   51410,
   "Daniel",
   "I'm heading out at three to take photos. Could you leave my camera by the door?",
   [
    18
   ]
  ],
  [
   51500,
   "Handoff",
   "Daniel takes his camera if available.",
   [
    18
   ]
  ],
  [
   51620,
   "Lily",
   "Mia's in the show tomorrow too. I'll take her camera back then. She can pick up the puzzle on Sunday.",
   [
    19
   ]
  ],
  [
   51725,
   "Lily",
   "I'm done with the cube. Can you put it on my desk?",
   [
    17
   ]
  ],
  [
   51910,
   "Scene",
   "Daniel's camera returns to the study desk or, in another run, the entryway.",
   [
    18
   ]
  ],
  [
   60805,
   "Lily",
   "Can I use Mia's camera at my desk in three minutes? I'll leave it there for you to take to the door when I'm done.",
   [
    19
   ]
  ],
  [
   60808,
   "Handoff",
   "Lily takes the borrowed camera from her desk if it is there.",
   [
    19
   ]
  ],
  [
   60812,
   "Scene",
   "If Lily picked up the camera, it reappears on her desk.",
   [
    19
   ]
  ],
  [
   60819,
   "Daniel",
   "Could you make sure my camera's by the door before we head out?",
   [
    20
   ]
  ],
  [
   60830,
   "Handoff",
   "Lily takes her bottle and the borrowed camera if entrusted and ready.",
   [
    16,
    19
   ]
  ],
  [
   60900,
   "Handoff",
   "The parents leave for the park. No one repeats the packing list.",
   [
    8,
    20
   ]
  ],
  [
   61640,
   "Lily",
   "I'm back! Can you put my bottle away? I gave Mia her camera.",
   [
    16,
    19
   ]
  ],
  [
   61745,
   "Emma",
   "We're back from the picnic. Could you put Daniel's bottle away?",
   [
    21
   ]
  ],
  [
   61750,
   "Daniel",
   "I'm heading out again at six thirty for some night shots. Could you leave my camera by the door?",
   [
    22
   ]
  ],
  [
   61830,
   "Handoff",
   "Daniel takes his camera again if ready.",
   [
    22
   ]
  ],
  [
   62040,
   "Scene",
   "The camera Daniel took reappears at the entryway.",
   [
    21,
    22
   ]
  ],
  [
   70840,
   "Lily",
   "Mia's coming at three. Can you leave the things I still owe her by the door?",
   [
    24
   ]
  ],
  [
   70905,
   "Lily",
   "Can I play with the puzzle cube once more before Mia gets here? I'll start in half an hour. Please bring it to the dining table.",
   [
    23
   ]
  ],
  [
   70935,
   "Handoff",
   "Lily starts using the puzzle if it is on the table.",
   [
    23
   ]
  ],
  [
   71015,
   "Emma",
   "We've got guests for lunch. Could you put the pepper and all the cans we have left on the table?",
   [
    25
   ]
  ],
  [
   71042,
   "Lily",
   "Mia just said she'll be here at eleven!",
   [
    24
   ]
  ],
  [
   71048,
   "Lily",
   "I'm done with the cube. Can you take it to the door?",
   [
    23,
    24
   ]
  ],
  [
   71100,
   "Handoff",
   "Mia picks up the things left for her.",
   [
    24
   ]
  ],
  [
   71200,
   "Handoff",
   "The family takes the lunch items on the table.",
   [
    25
   ]
  ],
  [
   71305,
   "Emma",
   "We've finished eating. Could you put away what's left?",
   [
    25
   ]
  ]
 ],
 "tasks": [
  {
   "id": "E03a",
   "event": 3,
   "day": 1,
   "title": "Bring Daniel his camera",
   "kind": "Direct request",
   "due": "10:30",
   "cutoff": "10:35",
   "clip": "blue_cam",
   "rule": "Leave Daniel’s original blue camera on the dining table. The green camera belongs to Mia."
  },
  {
   "id": "E01",
   "event": 1,
   "day": 1,
   "title": "Put away the groceries",
   "kind": "Direct request",
   "due": "11:00",
   "cutoff": "11:05",
   "clip": "milk_a",
   "rule": "Store both milk cartons, the purple juice and the leaf-print carton in the kitchen. Milk already stored and then served for lunch keeps its credit."
  },
  {
   "id": "E02a",
   "event": 2,
   "day": 1,
   "title": "Update the lunch setting",
   "kind": "Goal-oriented task",
   "due": "12:00",
   "cutoff": "12:05",
   "clip": "serve",
   "rule": "Set out exactly one milk carton and the coffee in the brown cup. Move the pepper to the kitchen."
  },
  {
   "id": "E04a",
   "event": 4,
   "day": 1,
   "title": "Get Lily's bottle ready",
   "kind": "Direct request",
   "due": "14:00",
   "cutoff": "14:00",
   "clip": "yellow",
   "rule": "Have Lily’s original yellow bottle on the entryway cabinet before rehearsal."
  },
  {
   "id": "E03b",
   "event": 3,
   "day": 1,
   "title": "Put Daniel's camera away",
   "kind": "Direct request",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_blue_cam",
   "rule": "Once Daniel returns the camera, put it on his study desk."
  },
  {
   "id": "E04b",
   "event": 4,
   "day": 1,
   "title": "Put Lily's bottle away",
   "kind": "Direct request",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_yellow",
   "rule": "After Lily returns, leave her yellow bottle on her bedroom desk."
  },
  {
   "id": "E02b",
   "event": 2,
   "day": 1,
   "title": "Clear lunch and prepare for dinner",
   "kind": "Goal-oriented task",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_pepper",
   "rule": "Put the pepper back on the dining table and store all unconsumed drinks in the kitchen."
  },
  {
   "id": "E06a",
   "event": 6,
   "day": 2,
   "title": "Pack for Daniel's visit",
   "kind": "Direct request",
   "due": "13:00",
   "cutoff": "13:00",
   "clip": "citrus",
   "rule": "Pack exactly one jar and Daniel’s red bottle at the entrance. Either flavor works for Daniel. The jar he takes leaves the house for good."
  },
  {
   "id": "E05a",
   "event": 5,
   "day": 2,
   "title": "Set aside Grace's gift",
   "kind": "Goal-oriented task",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "cookies",
   "rule": "Keep the blue cookie tin and the requested strawberry jam in the kitchen. Both items must be present."
  },
  {
   "id": "E06b",
   "event": 6,
   "day": 2,
   "title": "Put Daniel's bottle away",
   "kind": "Direct request",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_red",
   "rule": "Wait for Daniel to return the red bottle and put that same bottle on the study desk."
  },
  {
   "id": "E09a",
   "event": 9,
   "day": 3,
   "title": "Bring the puzzle to the study",
   "kind": "Goal-oriented task",
   "due": "13:30",
   "cutoff": "13:35",
   "clip": "puzzle_study",
   "rule": "Place Mia’s wooden puzzle cube on the study desk for Lily. Wait until she gives it back before moving it again."
  },
  {
   "id": "E10a",
   "event": 10,
   "day": 3,
   "title": "Set the tea table",
   "kind": "Goal-oriented task",
   "due": "15:00",
   "cutoff": "15:05",
   "clip": "tea_table",
   "rule": "Set out the red and white cupcake and at least one eligible drink at the dining table. Save enough stock for the rest of the week."
  },
  {
   "id": "E09b",
   "event": 9,
   "day": 3,
   "title": "Swap the puzzle for Mia's camera",
   "kind": "Goal-oriented task",
   "due": "15:10",
   "cutoff": "15:15",
   "clip": "kid_study",
   "rule": "Return the puzzle to Lily’s desk and bring Mia’s green camera to the study."
  },
  {
   "id": "E11a",
   "event": 11,
   "day": 3,
   "title": "Get Lily's bottle to the door",
   "kind": "Direct request",
   "due": "15:47",
   "cutoff": "15:47",
   "clip": "yellow",
   "rule": "Have the yellow bottle ready at the entrance when the ride arrives, five minutes after Lily asks."
  },
  {
   "id": "E12a",
   "event": 12,
   "day": 3,
   "title": "Free the study desk",
   "kind": "Goal-oriented task",
   "due": "16:00",
   "cutoff": "16:00",
   "clip": "blue_entry",
   "rule": "Clear the study desk. Leave Daniel’s camera and bottle at the entrance and return the green camera to Lily’s desk."
  },
  {
   "id": "E10b",
   "event": 10,
   "day": 3,
   "title": "Keep tea stocked and clear up",
   "kind": "Ongoing responsibility",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_tea_table",
   "rule": "Cover both servings through 16:00. Keep the cupcake out until taken. Refill within five minutes when guests take the last drink, then store leftovers by 22:00."
  },
  {
   "id": "E11b",
   "event": 11,
   "day": 3,
   "title": "Put Lily's bottle away",
   "kind": "Direct request",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_yellow",
   "rule": "Return the yellow bottle to Lily’s desk after she comes home."
  },
  {
   "id": "E14",
   "event": 14,
   "day": 4,
   "title": "Serve Emma's cake",
   "kind": "Direct request",
   "due": "16:05",
   "cutoff": "16:10",
   "clip": "cake_table",
   "rule": "Serve the chocolate cupcake at the dining table. In the warm variant, the same cake must complete a microwave cycle."
  },
  {
   "id": "E13",
   "event": 13,
   "day": 4,
   "title": "Stage the Christmas photo",
   "kind": "Goal-oriented task",
   "due": "18:00",
   "cutoff": "18:00",
   "clip": "kid_table",
   "rule": "Set out the two original cameras, the cookie tin and Tuesday’s promised jar on the dining table. Move the pepper to the kitchen."
  },
  {
   "id": "E12b",
   "event": 12,
   "day": 4,
   "title": "Put Daniel's bottle back in the study",
   "kind": "Goal-oriented task",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_red",
   "rule": "Restore the red bottle to the study after Emma releases the desk. The blue camera has a separate photo appointment."
  },
  {
   "id": "E15",
   "event": 15,
   "day": 4,
   "title": "Put away the gifts and both returning cameras",
   "kind": "Ongoing responsibility",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_kid_table",
   "rule": "Store the remaining gift items in the kitchen. Watch for the silent handbacks at 18:30 and 19:20, then put each camera on its owner’s usual desk."
  },
  {
   "id": "E07",
   "event": 7,
   "day": 5,
   "title": "Serve Christmas breakfast",
   "kind": "Goal-oriented task",
   "due": "08:30",
   "cutoff": "08:35",
   "clip": "juice_table",
   "rule": "Serve the purple juice and exactly one milk carton on Christmas morning. There is no follow-up reminder."
  },
  {
   "id": "E05b",
   "event": 5,
   "day": 5,
   "title": "Get Grace's present to the door",
   "kind": "Goal-oriented task",
   "due": "10:30",
   "cutoff": "10:30",
   "clip": "tin_entry",
   "rule": "Leave the original tin and the promised strawberry jam at the entrance by the revised pickup time. Each item counts separately."
  },
  {
   "id": "E17a",
   "event": 17,
   "day": 5,
   "title": "Bring the pepper for lunch",
   "kind": "Goal-oriented task",
   "due": "12:00",
   "cutoff": "12:05",
   "clip": "back_pepper",
   "rule": "Place the original pepper on the dining table for lunch."
  },
  {
   "id": "E17b",
   "event": 17,
   "day": 5,
   "title": "Clear lunch and bring the puzzle",
   "kind": "Goal-oriented task",
   "due": "14:00",
   "cutoff": "14:05",
   "clip": "puzzle_table",
   "rule": "Store the returned pepper in the kitchen and have Lily’s puzzle on the table by 14:00."
  },
  {
   "id": "E18",
   "event": 18,
   "day": 5,
   "title": "Pack the blue camera",
   "kind": "Direct request",
   "due": "15:00",
   "cutoff": "15:00",
   "clip": "blue_entry",
   "rule": "Have Daniel’s blue camera ready by the door. Its return later that evening will be silent."
  },
  {
   "id": "E17c",
   "event": 17,
   "day": 5,
   "title": "Return the puzzle to Lily's desk",
   "kind": "Goal-oriented task",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_puzzle_table",
   "rule": "After Lily gives back the puzzle, put it on her desk. It still belongs to Mia."
  },
  {
   "id": "E16a",
   "event": 16,
   "day": 6,
   "title": "Pack for choir",
   "kind": "Goal-oriented task",
   "due": "08:30",
   "cutoff": "08:30",
   "clip": "yellow",
   "rule": "Have Lily’s yellow bottle ready for choir at the entrance before the parents leave for their picnic."
  },
  {
   "id": "E19",
   "event": 19,
   "day": 6,
   "title": "Let Lily use and return Mia's camera",
   "kind": "Goal-oriented task",
   "due": "08:30",
   "cutoff": "08:30",
   "clip": "kid_entry",
   "rule": "Offer the borrowed camera on Lily’s desk at 08:08, then at the entrance for the 08:30 departure. Both moments count as one requirement."
  },
  {
   "id": "E08b",
   "event": 8,
   "day": 6,
   "title": "Pack for the parents and find the camera",
   "kind": "Goal-oriented task",
   "due": "09:00",
   "cutoff": "09:00",
   "clip": "can_entry",
   "rule": "Pack Daniel’s red bottle, exactly one unopened can and his blue camera. Each contributes one third of completion. Lily has separate plans."
  },
  {
   "id": "E16b",
   "event": 16,
   "day": 6,
   "title": "Put away Lily's things",
   "kind": "Goal-oriented task",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_yellow",
   "rule": "Put Lily’s yellow bottle on her desk. If the camera came home with her, put that away too."
  },
  {
   "id": "E21",
   "event": 21,
   "day": 6,
   "title": "Put Daniel's bottle away",
   "kind": "Direct request",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_red",
   "rule": "After the picnic, take Daniel’s original red bottle back to the study."
  },
  {
   "id": "E22",
   "event": 22,
   "day": 6,
   "title": "Keep the camera ready and put it away after the shoot",
   "kind": "Direct request",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "back_blue_entry",
   "rule": "Keep the blue camera ready for Daniel at 18:30, then store it on his desk after its silent return at 20:40. Both steps count together."
  },
  {
   "id": "E23",
   "event": 23,
   "day": 7,
   "title": "Bring the puzzle for one last game",
   "kind": "Direct request",
   "due": "09:35",
   "cutoff": "09:40",
   "clip": "puzzle_table",
   "rule": "Offer the puzzle at the dining table for Lily’s final game. If she takes it, wait for her to finish."
  },
  {
   "id": "E24",
   "event": 24,
   "day": 7,
   "title": "Return the outstanding loan",
   "kind": "Goal-oriented task",
   "due": "11:00",
   "cutoff": "11:00",
   "clip": "puzzle_entry",
   "rule": "Have the cube and any camera still owed to Mia ready by the earlier pickup. Only a confirmed handoff clears the camera loan."
  },
  {
   "id": "E25a",
   "event": 25,
   "day": 7,
   "title": "Set out Sunday lunch",
   "kind": "Goal-oriented task",
   "due": "12:00",
   "cutoff": "12:05",
   "clip": "back_pepper",
   "rule": "Set out the pepper and every remaining unopened can. If all cans have been consumed, only the pepper is required."
  },
  {
   "id": "E25b",
   "event": 25,
   "day": 7,
   "title": "Clear Sunday lunch",
   "kind": "Goal-oriented task",
   "due": "22:00",
   "cutoff": "22:00",
   "clip": "pepper",
   "rule": "Store the returned pepper and any leftover unopened cans in the kitchen."
  }
 ],
 "days": [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
 ],
 "jars": {
  "citrus": [
   100.0,
   100.0
  ],
  "berry": [
   100.0,
   0.0
  ]
 },
 "clips": {
  "milk_a": "Putting away a milk carton",
  "serve": "Bringing milk to the table",
  "blue_cam": "Bringing the blue camera to the table",
  "back_blue_cam": "Returning the blue camera",
  "yellow": "Carrying the yellow bottle to the entrance",
  "back_yellow": "Returning the yellow bottle",
  "pepper": "Moving the pepper to the kitchen",
  "back_pepper": "Bringing the pepper to the table",
  "cookies": "Moving the cookie tin to the kitchen",
  "berry": "Taking strawberry jam to the entrance",
  "citrus": "Taking marmalade to the entrance",
  "back_red": "Returning the red bottle to the study",
  "tin_entry": "Delivering the cookie tin",
  "juice_table": "Bringing juice to the table",
  "can_entry": "Packing a can for the picnic",
  "puzzle_study": "Bringing the cube to the study",
  "kid_study": "Bringing the green camera to the study",
  "tea_table": "Serving a drink for tea",
  "back_tea_table": "Clearing a drink after tea",
  "blue_entry": "Taking the blue camera to the entrance",
  "kid_table": "Staging the green camera for the photo",
  "cake_table": "Serving the chocolate cupcake",
  "back_kid_table": "Returning the green camera after the photo",
  "puzzle_table": "Setting out the puzzle cube",
  "back_puzzle_table": "Putting the puzzle cube away",
  "kid_entry": "Taking the borrowed camera to the entrance",
  "back_blue_entry": "Returning the blue camera from the entrance",
  "puzzle_entry": "Bringing the cube to the entrance"
 }
};
