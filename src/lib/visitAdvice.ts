// Advice is keyed by the activity, including exceptions to the directory categories.
const advice = {
  worship: [
    ['Can I pause during a service?', 'Ask a steward where visitors may sit. Wait outside if the aisle is in use for a procession.', 'ಆರಾಧನೆಯ ವೇಳೆ ನಿಲ್ಲಬಹುದೇ?', 'ಕುಳಿತುಕೊಳ್ಳುವ ಸ್ಥಳವನ್ನು ಸೇವಕರಲ್ಲಿ ಕೇಳಿ. ಮೆರವಣಿಗೆ ನಡೆಯುತ್ತಿದ್ದರೆ ಹೊರಗೆ ಕಾಯಿರಿ.'],
    ['What if I cannot manage steps?', 'Ask at the gate about a level approach before joining the worship queue. Agree on an outside meeting point first.', 'ಮೆಟ್ಟಿಲು ಏರಲು ಆಗದಿದ್ದರೆ?', 'ಸಾಲು ಸೇರುವ ಮುನ್ನ ಸಮತಟ್ಟಾದ ದಾರಿ ಬಗ್ಗೆ ಗೇಟಿನಲ್ಲಿ ಕೇಳಿ. ಹೊರಗೆ ಭೇಟಿಯ ಜಾಗ ನಿಗದಿಪಡಿಸಿ.'],
    ['May I photograph worshippers?', 'Keep the camera away during prayer. Ask before including anyone in an exterior portrait.', 'ಪ್ರಾರ್ಥಿಸುವವರ ಚಿತ್ರ ತೆಗೆಯಬಹುದೇ?', 'ಪ್ರಾರ್ಥನೆ ವೇಳೆ ಕ್ಯಾಮೆರಾ ಇಟ್ಟುಬಿಡಿ. ಹೊರಗೆ ವ್ಯಕ್ತಿಯ ಚಿತ್ರ ತೆಗೆಯುವ ಮುನ್ನ ಅನುಮತಿ ಕೇಳಿ.']
  ],
  walk: [
    ['What changes after rain?', 'Choose a short stretch of firm path with a clear return. Avoid slick edges and allow more time to get back.', 'ಮಳೆಯ ಬಳಿಕ ಏನು ಬದಲಾಗುತ್ತದೆ?', 'ಗಟ್ಟಿಯಾದ ಚಿಕ್ಕ ದಾರಿ ಆರಿಸಿ. ಜಾರುವ ಅಂಚು ತಪ್ಪಿಸಿ ಮರಳಲು ಹೆಚ್ಚು ಸಮಯ ಬಿಡಿ.'],
    ['How can I shorten the walk with a pushchair?', 'Check the first path for steps and kerbs before committing to a loop. Return along the same level stretch if necessary.', 'ಮಗುವಿನ ತಳ್ಳುಗಾಡಿಯೊಂದಿಗೆ ದಾರಿ ಕಡಿಮೆ ಮಾಡುವುದು ಹೇಗೆ?', 'ಸುತ್ತು ಆರಂಭಿಸುವ ಮುನ್ನ ಮೆಟ್ಟಿಲು ಮತ್ತು ಎತ್ತರದ ಅಂಚು ನೋಡಿ. ಬೇಕಾದರೆ ಸಮತಟ್ಟಾದ ದಾರಿಯಲ್ಲೇ ಮರಳಿ.'],
    ['How do we avoid missing our pickup?', 'Save the gate you entered through and share that pin with your driver. A general park pin can point well inside the grounds.', 'ವಾಹನವನ್ನು ಎಲ್ಲಿ ಭೇಟಿಯಾಗಬೇಕು?', 'ಬಂದ ಗೇಟಿನ ಸ್ಥಳ ಉಳಿಸಿ ಚಾಲಕರಿಗೆ ಕಳುಹಿಸಿ. ಸಾಮಾನ್ಯ ನಕ್ಷೆ ಗುರುತು ಒಳಭಾಗದಲ್ಲಿರಬಹುದು.']
  ],
  market: [
    ['Can I buy a small quantity?', 'Ask for the smallest retail unit first. A price for a whole crate or bundle can sound very different from a single-item price.', 'ಸ್ವಲ್ಪ ಮಾತ್ರ ಕೊಳ್ಳಬಹುದೇ?', 'ಚಿಲ್ಲರೆ ಮಾರಾಟದ ಕನಿಷ್ಠ ಅಳತೆ ಕೇಳಿ. ಪೆಟ್ಟಿಗೆ ಅಥವಾ ಕಟ್ಟಿನ ಬೆಲೆ ಮತ್ತು ಒಂದರ ಬೆಲೆ ಬೇರೆ.'],
    ['Is a pushchair practical?', 'Stay near the wide outer shopfronts when handcarts are moving. Avoid narrow aisles with no turning space.', 'ಮಗುವಿನ ತಳ್ಳುಗಾಡಿ ತರಬಹುದೇ?', 'ಕೈಗಾಡಿಗಳು ಓಡಾಡುವಾಗ ಅಗಲವಾದ ಹೊರ ಅಂಗಡಿಗಳ ಬಳಿ ಇರಿ. ತಿರುಗಲು ಜಾಗವಿಲ್ಲದ ದಾರಿ ತಪ್ಪಿಸಿ.'],
    ['Can I photograph a stall close up?', 'Ask the vendor first and wait until the weighing and payment are finished. Leave baskets where they are.', 'ಮಳಿಗೆಯ ಹತ್ತಿರದ ಚಿತ್ರ ತೆಗೆಯಬಹುದೇ?', 'ಮಾರಾಟಗಾರರನ್ನು ಕೇಳಿ ತೂಕ ಮತ್ತು ಹಣ ಪಾವತಿ ಮುಗಿಯುವವರೆಗೆ ಕಾಯಿರಿ. ಬುಟ್ಟಿ ಸರಿಸಬೇಡಿ.']
  ],
  civic: [
    ['Is the exterior enough for a first visit?', 'Yes. Plan around the public view and treat any indoor access as a separate arrangement.', 'ಮೊದಲ ಭೇಟಿಗೆ ಹೊರನೋಟ ಸಾಕೇ?', 'ಹೌದು. ಸಾರ್ವಜನಿಕ ಜಾಗದಿಂದ ನೋಡಿ, ಒಳಪ್ರವೇಶಕ್ಕೆ ಪ್ರತ್ಯೇಕ ಯೋಜನೆ ಮಾಡಿ.'],
    ['Where can I wait for my group?', 'Choose a public landmark away from working entrances. Share the side of the road as well as the building name.', 'ಗುಂಪಿಗಾಗಿ ಎಲ್ಲಿ ಕಾಯಲಿ?', 'ಪ್ರವೇಶದಿಂದ ದೂರ ಸಾರ್ವಜನಿಕ ಗುರುತು ಆರಿಸಿ. ಕಟ್ಟಡದ ಹೆಸರು ಮತ್ತು ರಸ್ತೆಯ ಬದಿ ತಿಳಿಸಿ.'],
    ['Should I cross for a better angle?', 'Use a marked crossing only. If the route is awkward, change your angle along the same pavement.', 'ಉತ್ತಮ ನೋಟಕ್ಕೆ ರಸ್ತೆ ದಾಟಬೇಕೇ?', 'ಗುರುತಿಸಿದ ಸ್ಥಳದಲ್ಲೇ ದಾಟಿ. ದಾರಿ ಕಷ್ಟವಾದರೆ ಅದೇ ಪಾದಚಾರಿ ಮಾರ್ಗದಲ್ಲಿ ಕೋನ ಬದಲಿಸಿ.']
  ],
  show: [
    ['Can I arrive after the start?', 'Plan to be seated before the programme begins. Ask the box office about late entry before buying a tight connection.', 'ಆರಂಭದ ಬಳಿಕ ಬರಬಹುದೇ?', 'ಆರಂಭಕ್ಕೆ ಮುನ್ನ ಕುಳಿತುಕೊಳ್ಳಿ. ಸಮಯ ಕಡಿಮೆಯಿದ್ದರೆ ಟಿಕೆಟ್ ಖರೀದಿಗೆ ಮುನ್ನ ತಡ ಪ್ರವೇಶದ ನಿಯಮ ಕೇಳಿ.'],
    ['How do I arrange an accessible seat?', 'Contact the venue before choosing a session to confirm a step-free route and adjacent seating for a companion.', 'ಸುಲಭ ಪ್ರವೇಶದ ಆಸನ ಹೇಗೆ ಪಡೆಯಲಿ?', 'ಪ್ರದರ್ಶನ ಆರಿಸುವ ಮುನ್ನ ಮೆಟ್ಟಿಲಿಲ್ಲದ ದಾರಿ ಮತ್ತು ಜೊತೆಯವರ ಪಕ್ಕದ ಆಸನದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.'],
    ['Can I take a young child?', 'Check the age rule for the specific performance and whether the child needs a separate ticket.', 'ಚಿಕ್ಕ ಮಗುವನ್ನು ತರಬಹುದೇ?', 'ಆ ಪ್ರದರ್ಶನದ ವಯೋಮಿತಿ ಮತ್ತು ಮಗುವಿಗೆ ಪ್ರತ್ಯೇಕ ಟಿಕೆಟ್ ಬೇಕೇ ಎಂದು ನೋಡಿ.']
  ],
  visit: [
    ['How should I plan a family visit?', 'Let each person choose one stop before you start. Keep the second choice optional if the first takes longer.', 'ಕುಟುಂಬದ ಭೇಟಿ ಹೇಗೆ ಯೋಜಿಸಲಿ?', 'ಪ್ರತಿಯೊಬ್ಬರೂ ಒಂದೊಂದು ತಾಣ ಆರಿಸಲಿ. ಮೊದಲ ತಾಣಕ್ಕೆ ಹೆಚ್ಚು ಸಮಯ ಬೇಕಾದರೆ ಎರಡನೆಯದು ಐಚ್ಛಿಕವಾಗಿರಲಿ.'],
    ['Is there a step-free route throughout?', 'Ask staff which sections have a level approach before buying admission. Confirm the return route as well as the entrance.', 'ಎಲ್ಲೆಡೆ ಮೆಟ್ಟಿಲಿಲ್ಲದ ದಾರಿ ಇದೆಯೇ?', 'ಟಿಕೆಟ್ ಪಡೆಯುವ ಮುನ್ನ ಯಾವ ಭಾಗಕ್ಕೆ ಸಮತಟ್ಟಾದ ದಾರಿ ಇದೆ ಎಂದು ಕೇಳಿ. ಮರಳುವ ದಾರಿಯನ್ನೂ ವಿಚಾರಿಸಿ.'],
    ['Can I leave for lunch and come back?', 'Confirm re-entry before passing the exit. If admission is for one entry, schedule lunch after the visit.', 'ಊಟಕ್ಕೆ ಹೊರಗೆ ಹೋಗಿ ಮರಳಬಹುದೇ?', 'ಹೊರಡುವ ಮುನ್ನ ಮರುಪ್ರವೇಶ ವಿಚಾರಿಸಿ. ಒಂದೇ ಪ್ರವೇಶವಿದ್ದರೆ ಭೇಟಿಯ ಬಳಿಕ ಊಟ ಮಾಡಿ.']
  ]
};
export function visitAdvice(kind: string, lang: 'en' | 'kn') {
  const key = ['church','temple'].includes(kind) ? 'worship'
    : ['garden','park'].includes(kind) ? 'walk'
    : kind === 'show' || kind === 'market' || kind === 'civic' ? kind : 'visit';
  return advice[key].map(row => lang === 'en' ? row.slice(0,2) : row.slice(2));
}
