// Bilingual clinical English overlays for all 10 emergency first-aid protocols.

export interface FirstAidStepEn {
  stepNumber: number;
  titleEn: string;
  descriptionEn: string;
}

export interface FirstAidEnOverlay {
  stepsEn: FirstAidStepEn[];
  prohibitedActionsEn: string[];
  redFlagSymptomsEn: string[];
}

export const FIRST_AID_EN_MAP: Record<string, FirstAidEnOverlay> = {
  "snakebite-antivenom-protocol": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Keep the patient calm and lying flat",
        descriptionEn:
          "Fear and agitation raise heart rate and accelerate venom spread through the bloodstream. Reassure the patient, lay them down still, and strictly stop all walking or exertion.",
      },
      {
        stepNumber: 2,
        titleEn: "Complete immobilization of the bitten limb",
        descriptionEn:
          "Splint the affected arm or leg just like a bone fracture using a flat wooden board, ruler, or padded sling bound loosely with cloth so muscles cannot contract or move.",
      },
      {
        stepNumber: 3,
        titleEn: "Remove tight clothing, rings, and watches promptly",
        descriptionEn:
          "Severe swelling often develops rapidly around the bite site. Gently remove finger rings, anklets, watches, tight trousers, or shoes before swelling sets in.",
      },
      {
        stepNumber: 4,
        titleEn: "Clean the wound gently and note snake features",
        descriptionEn:
          "Gently rinse the bite area with plain soap and water without scrubbing. Do not waste time trying to catch or kill the snake; if safe, take a photo from a safe distance.",
      },
      {
        stepNumber: 5,
        titleEn: "Immediate transfer to hospital emergency",
        descriptionEn:
          "Transport the patient directly to Feni Sadar Hospital Emergency Department (or the nearest 24/7 government hospital) where doctors and polyvalent antivenom are available round the clock.",
      },
    ],
    prohibitedActionsEn: [
      "Strictly avoid tight tourniquets with rope, wire, or cloth that cut off blood circulation (causes tissue necrosis and limb loss).",
      "Never cut or incise the bite wound with a blade, knife, or scissors to let blood out (risks severe hemorrhage and tetanus).",
      "Never attempt unscientific mouth suction to extract venom (venom can enter through oral mucosal breaks in the rescuer).",
      "Strictly avoid applying acids, lime paste, carbolic acid, cow dung, snake stones, or herbal leaves to the wound.",
      "Do not waste life-saving golden hours visiting faith healers, snake charmers (ojha/bede), or untrained quacks.",
    ],
    redFlagSymptomsEn: [
      "Heavy drooping eyelids or inability to open the eyes (Ptosis).",
      "Slurred speech, difficulty swallowing, or labored breathing.",
      "Spontaneous bleeding from the gums, nose, or urine in addition to the bite site.",
      "Dark reddish or black cola-colored urine.",
    ],
  },
  "burn-care-and-scalds-first-aid": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Immediate Cooling with Running Tap Water",
        descriptionEn:
          "Hold the burned area under cool, gently running tap water continuously for 15 to 20 minutes immediately after injury. This halts deep thermal transfer and limits tissue destruction.",
      },
      {
        stepNumber: 2,
        titleEn: "Gently remove loose clothing and jewelry",
        descriptionEn:
          "Carefully take off rings, bangles, belts, watches, and non-adherent clothing around the burn site quickly before progressive swelling begins.",
      },
      {
        stepNumber: 3,
        titleEn: "Apply a clean, sterile non-stick covering",
        descriptionEn:
          "Loosely drape a clean, dry cotton cloth or sterile gauze over the burn to shield exposed nerve endings from air and prevent bacterial contamination.",
      },
      {
        stepNumber: 4,
        titleEn: "Give oral rehydration solution (ORS) and fluids",
        descriptionEn:
          "If the patient is fully conscious and able to swallow safely, give frequent sips of ORS or clean water. Significant burns cause rapid body fluid loss and dehydration.",
      },
      {
        stepNumber: 5,
        titleEn: "Transfer to a Burn Unit or hospital emergency",
        descriptionEn:
          "If burns involve the face, eyes, hands, or genitals, or cover a wide area, transfer promptly by ambulance to Feni Sadar Hospital or a specialized burn center.",
      },
    ],
    prohibitedActionsEn: [
      "Do not apply ice or ice-cold water on burns (extreme cold constricts blood vessels, causing frostbite and deeper tissue necrosis).",
      "Never apply toothpaste, egg white, ghee, cooking oil, turmeric, cow dung, or ink (these trap heat and trigger severe bacterial infection and sepsis).",
      "Never puncture burn blisters with a needle or peel away blistered skin.",
      "Do not yank away clothing melted or stuck to the burn wound; carefully trim around the stuck fabric with scissors.",
      "Do not cover raw burns directly with raw cotton wool, as cotton fibers stick to the wound bed and worsen infection.",
    ],
    redFlagSymptomsEn: [
      "Burns involving the face, neck, eyes, or airway (shortness of breath or soot around nose/mouth).",
      "Burns covering more than 10% of body surface area or skin appearing waxy white, charred black, and painless (3rd-degree deep burn).",
      "Burn injuries of any size in infants, young children, or elderly patients.",
      "Electrical burns or burns caused by strong acids or industrial chemicals.",
    ],
  },
  "drowning-and-cpr-life-saving-protocol": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Rescue safely and lay flat on a firm surface",
        descriptionEn:
          "While ensuring your own safety first, pull the victim out of water promptly and place them flat on their back (supine) on a firm, level ground surface.",
      },
      {
        stepNumber: 2,
        titleEn: "Check responsiveness and breathing within 10 seconds",
        descriptionEn:
          "Tap the shoulders gently and shout loudly while watching the chest for normal rise and fall or listening near the mouth and nose for airflow.",
      },
      {
        stepNumber: 3,
        titleEn: "Deliver 30 firm, rapid chest compressions",
        descriptionEn:
          "Place both hands interlocked at the center of the chest (sternum) with straight elbows and push hard and fast 30 times at 100–120 compressions per minute, at least 2 to 2.4 inches deep.",
      },
      {
        stepNumber: 4,
        titleEn: "Open airway and give 2 rescue breaths",
        descriptionEn:
          "Tilt the head slightly back, lift the chin, pinch the nostrils shut, seal your mouth over theirs, and deliver 2 breaths (1 second each) watching the chest visibly rise.",
      },
      {
        stepNumber: 5,
        titleEn: "Continue 30:2 CPR cycles without interruption",
        descriptionEn:
          "Keep repeating cycles of 30 chest compressions and 2 rescue breaths continuously until trained emergency responders arrive or the patient regains spontaneous breathing and consciousness.",
      },
    ],
    prohibitedActionsEn: [
      "Never hang the victim upside down or press forcefully on the stomach to drain water (stomach contents can regurgitate into the airway and cause fatal aspiration).",
      "Do not delay or hesitate starting CPR if breathing and pulse are absent.",
      "Never perform CPR on a soft mattress or uneven surface; chest compressions require a hard flat floor or ground.",
      "Do not keep the patient at home even after regaining consciousness; inhaled water can trigger delayed secondary drowning or ARDS within hours in hospital-unmonitored patients.",
    ],
    redFlagSymptomsEn: [
      "Cold, pale skin with bluish or purple discoloration of lips and tongue (Cyanosis).",
      "Fixed, dilated pupils with complete unresponsiveness.",
      "White or blood-tinged pink froth coming from the mouth or nose.",
      "Failure of spontaneous breathing or pulse to return during CPR.",
    ],
  },
  "poisoning-chemical-and-insecticide-first-aid": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Strictly prohibit induced vomiting",
        descriptionEn:
          "Do not force vomiting using salt water, oil, or fingers in the throat. Regurgitated acids or alkalis can perforate the esophagus and burn the airway again.",
      },
      {
        stepNumber: 2,
        titleEn: "Decontaminate mouth and skin immediately",
        descriptionEn:
          "Gently wipe or rinse residual chemical from around the mouth with clean water. If pesticide soaked into clothing or skin, remove contaminated clothes promptly and wash skin thoroughly with plenty of water.",
      },
      {
        stepNumber: 3,
        titleEn: "Place in left lateral recovery position",
        descriptionEn:
          "Lay the patient on their left side with the head slightly lowered so any spontaneous vomit drains safely out of the mouth rather than entering the windpipe.",
      },
      {
        stepNumber: 4,
        titleEn: "Bring the poison bottle, wrapper, or sample",
        descriptionEn:
          "Collect and carry the exact bottle, label, or tablet strip ingested (e.g., organophosphate pesticide, hydrochloric acid, sleeping pills) so emergency physicians can select the exact antidote immediately.",
      },
      {
        stepNumber: 5,
        titleEn: "Rush immediately to hospital emergency",
        descriptionEn:
          "Transfer without delay to Feni Sadar Hospital Emergency Department where 24/7 gastric lavage and life-saving antidotes (atropine, pralidoxime) are available.",
      },
    ],
    prohibitedActionsEn: [
      "Never induce vomiting by force under any circumstance (major cause of esophageal burns and chemical aspiration pneumonia).",
      "Do not force salt water or soapy water by mouth (can cause life-threatening hypernatremia and acute kidney injury).",
      "Never give any liquids, milk, or oral medicine to an unconscious or convulsing patient.",
      "Do not force excess water or milk if kerosene or petrol was swallowed.",
    ],
    redFlagSymptomsEn: [
      "Profuse white froth or excessive salivation from mouth and nose (organophosphate toxicity).",
      "Abnormally constricted pinpoint pupils.",
      "Severe breathing distress, groaning respirations, or onset of seizures.",
      "Markedly slowed heart rate (bradycardia), collapse, or deep coma.",
    ],
  },
  "animal-bite-and-rabies-vaccine-protocol": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Wash continuously for 15–20 minutes with alkaline soap and water",
        descriptionEn:
          "Flush the wound immediately under running tap water with laundry soap or any alkaline soap for a full 15 to 20 minutes. Alkaline soap lather destroys the lipid envelope of the rabies virus.",
      },
      {
        stepNumber: 2,
        titleEn: "Apply antiseptic solution",
        descriptionEn:
          "After thorough washing, pat dry with clean cotton or gauze and apply 10% Povidone-Iodine or antiseptic spirit over the wound surface.",
      },
      {
        stepNumber: 3,
        titleEn: "Receive Day-0 anti-rabies vaccine on the same day",
        descriptionEn:
          "Do not delay—visit Feni Sadar Hospital or an authorized vaccination center on the exact day of the bite to receive the first dose (Day 0) of anti-rabies vaccine.",
      },
      {
        stepNumber: 4,
        titleEn: "Administer Tetanus toxoid and RIG if indicated",
        descriptionEn:
          "For Category-3 wounds (bleeding punctures or torn tissue), Rabies Immunoglobulin (RIG) infiltrated around the wound plus tetanus prophylaxis are required alongside the vaccine.",
      },
      {
        stepNumber: 5,
        titleEn: "Observe the biting animal for 10 days",
        descriptionEn:
          "If possible, do not kill the dog or cat; keep it safely observed for 10 days. Consult your doctor urgently if the animal falls sick, behaves erratically, or dies within 10 days.",
      },
    ],
    prohibitedActionsEn: [
      "Never stitch (suture) an animal bite wound shut or wrap it in a tight sealed bandage (traps rabies virus directly near peripheral nerves).",
      "Strictly avoid applying lime paste, betel nut, kerosene, chili powder, soil, or herbal leaves to the wound.",
      "Never skip vaccination relying on blessed water, sweets, or charms—rabies is virtually 100% fatal once symptoms appear.",
      "Do not ignore minor cat scratches or licks without bleeding, as saliva still transmits rabies virus.",
    ],
    redFlagSymptomsEn: [
      "Deep bites on the face, neck, head, or fingertips (closest to the brain and cranial nerves).",
      "Uncontrolled bleeding or deeply torn muscle tissue.",
      "Intense fear or throat spasms triggered by water or air drafts (Hydrophobia / Aerophobia—late rabies signs).",
    ],
  },
  "electric-shock-emergency-protocol": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Cut off the electrical power source (Main Switch Off)",
        descriptionEn:
          "Immediately switch off the main circuit breaker (MCB) or unplug the appliance from the wall socket before approaching.",
      },
      {
        stepNumber: 2,
        titleEn: "Separate the victim using dry wood or plastic",
        descriptionEn:
          "If power cannot be turned off immediately, stand on dry rubber shoes or dry wood and push the live wire away using a dry wooden stick, bamboo pole, or plastic chair.",
      },
      {
        stepNumber: 3,
        titleEn: "Check consciousness, breathing, and pulse",
        descriptionEn:
          "Once safely separated from current, lay the victim flat in a dry area and check chest rise, breathing, and pulse within 10 seconds.",
      },
      {
        stepNumber: 4,
        titleEn: "Start CPR immediately if breathing has stopped",
        descriptionEn:
          "Electric shock frequently triggers cardiac arrest. If no breathing is detected, begin immediate CPR with 30 firm chest compressions followed by 2 rescue breaths.",
      },
      {
        stepNumber: 5,
        titleEn: "Cover electrical burn sites and transfer to hospital",
        descriptionEn:
          "Cover electrical entry and exit burn wounds lightly with clean dry cloth or sterile gauze and transfer urgently to emergency hospital care.",
      },
    ],
    prohibitedActionsEn: [
      "Never touch or grab the electrocuted person with bare hands while electric current is still live.",
      "Never use wet wood, metal rods, umbrellas, or damp cloth to move electrical wires.",
      "Do not force water, oil, or oral medications into the victim's mouth.",
      "Never leave an electric-shock victim unexamined at home even if external burns look minor—internal cardiac arrhythmia and kidney damage require ECG and lab evaluation.",
    ],
    redFlagSymptomsEn: [
      "Complete unconsciousness with absent breathing or pulse.",
      "Irregular heartbeat, palpitations, or severe chest pain (Ventricular Fibrillation).",
      "Violent muscle spasms, seizures, or limb numbness/paralysis.",
      "Reddish or dark cola-colored urine (Myoglobinuria—sign of acute muscle breakdown and kidney injury).",
    ],
  },
  "choking-and-heimlich-maneuver-protocol": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Identify the universal choking sign",
        descriptionEn:
          "If the person cannot speak, cannot cough forcefully, and clutches their throat with both hands, recognize complete airway obstruction immediately.",
      },
      {
        stepNumber: 2,
        titleEn: "Stand behind the person and position your fist",
        descriptionEn:
          "Stand behind the victim, make a fist with one hand, place the thumb side just above the navel and below the ribcage, and grasp your fist firmly with the other hand.",
      },
      {
        stepNumber: 3,
        titleEn: "Deliver 5 quick inward and upward Abdominal Thrusts",
        descriptionEn:
          "Pull sharply inward and upward in a J-shaped motion up to 5 times so residual lung air forces the lodged object out of the airway.",
      },
      {
        stepNumber: 4,
        titleEn: "Infants under 1 year: Back Blows & Chest Thrusts",
        descriptionEn:
          "Lay the infant face-down along your forearm with head lower than the chest, deliver 5 firm back blows between the shoulder blades, then turn face-up for 5 two-finger chest thrusts.",
      },
      {
        stepNumber: 5,
        titleEn: "Start CPR immediately if the person collapses unconscious",
        descriptionEn:
          "If the victim becomes unresponsive, lower them gently onto a firm flat floor and begin CPR. Check inside the mouth before each rescue breath and remove any visible object carefully.",
      },
    ],
    prohibitedActionsEn: [
      "Never sweep fingers blindly down the throat without seeing the object (Blind Finger Sweep pushes obstructions deeper into the windpipe).",
      "Do not perform abdominal thrusts if the person is coughing loudly on their own—encourage continued coughing instead.",
      "Never perform adult abdominal thrusts on infants under 1 year old (risks rupturing the liver or spleen).",
      "Never force water or cooked rice down the throat of a choking victim.",
    ],
    redFlagSymptomsEn: [
      "Face, lips, or fingernails turning blue or purple (Cyanosis).",
      "Inability to make any cough or vocal sound followed by sudden limp collapse.",
      "Airway remains blocked after 3 minutes despite repeated Heimlich maneuvers.",
    ],
  },
  "severe-bleeding-and-trauma-first-aid": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Apply Direct Firm Continuous Pressure",
        descriptionEn:
          "Place sterile gauze or a clean cotton cloth directly over the bleeding wound and press firmly with the palm continuously for 5 to 10 minutes without lifting to check.",
      },
      {
        stepNumber: 2,
        titleEn: "Add extra cloth layers if soaked—do not remove the first",
        descriptionEn:
          "If blood soaks through the initial pad, leave it in place so developing clots stay intact, stack fresh clean gauze or cloth on top, and keep pressing firmly.",
      },
      {
        stepNumber: 3,
        titleEn: "Elevate the injured limb above heart level",
        descriptionEn:
          "Provided no bone fracture is suspected, raise the bleeding arm or leg above the level of the patient's heart to slow arterial blood flow and venous oozing.",
      },
      {
        stepNumber: 4,
        titleEn: "Wrap with a snug Pressure Bandage",
        descriptionEn:
          "Once bleeding begins to slow, secure the layered dressing firmly using a clean roller bandage while keeping distal circulation intact.",
      },
      {
        stepNumber: 5,
        titleEn: "Apply a Tourniquet only for life-threatening spurting arterial bleed",
        descriptionEn:
          "If bright red arterial blood spurts uncontrollably from a limb, tie a broad cloth strip or tourniquet 2–3 inches above the wound, record the exact application time, and rush to a trauma center.",
      },
    ],
    prohibitedActionsEn: [
      "Do not repeatedly lift dressings to inspect the wound, as this dislodges newly formed blood clots and restarts bleeding.",
      "Never use thin string, rope, or wire as a tourniquet (cuts deeply into soft tissue and causes permanent nerve damage).",
      "Do not leave a tight tourniquet unmonitored for over 2 hours; document exact start time for hospital trauma teams.",
      "Never pack fresh cuts with soil, mud, lime paste, or loose cotton wool.",
    ],
    redFlagSymptomsEn: [
      "Bright red blood spurting rhythmically from the wound (arterial hemorrhage).",
      "Falling blood pressure, ice-cold clammy skin, and profuse sweating (Hemorrhagic Shock).",
      "Rolling eyes, slurred speech, confusion, or fainting.",
      "A large sharp object (knife, glass, rod) deeply embedded in the wound—leave it stabilized and never pull it out.",
    ],
  },
  "heat-stroke-and-hyperthermia-protocol": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Move rapidly to a shaded, cool environment",
        descriptionEn:
          "Remove the patient immediately from direct sun or extreme heat into an air-conditioned room or cool shaded space and lay them flat.",
      },
      {
        stepNumber: 2,
        titleEn: "Loosen and remove unnecessary outer clothing",
        descriptionEn:
          "Take off heavy garments, shoes, and socks gently to maximize skin airflow and heat dissipation.",
      },
      {
        stepNumber: 3,
        titleEn: "Rapid Evaporative Cooling with wet towels and fans",
        descriptionEn:
          "Sponge the entire skin surface with room-temperature water or wet towels while fanning vigorously with a table fan or hand fan to drop core temperature fast.",
      },
      {
        stepNumber: 4,
        titleEn: "Apply cloth-wrapped ice packs to neck, armpits, and groin",
        descriptionEn:
          "Place towel-wrapped ice packs on both sides of the neck, both armpits, and the groin (over major superficial blood vessels) to cool circulating blood rapidly.",
      },
      {
        stepNumber: 5,
        titleEn: "Transfer urgently for IV fluids and hospital care",
        descriptionEn:
          "If the patient is drowsy or unconscious, give nothing by mouth; call an ambulance immediately for emergency IV fluid resuscitation and temperature monitoring.",
      },
    ],
    prohibitedActionsEn: [
      "Never force water or ORS into an unconscious or semi-conscious victim's mouth (risks fatal aspiration pneumonia).",
      "Do not give fever tablets like Paracetamol or Aspirin—heat stroke reflects hypothalamic failure, not infection, and antipyretics risk liver/bleeding toxicity.",
      "Never submerge the entire body suddenly in ice water if it triggers violent shivering, which generates rebound internal heat.",
    ],
    redFlagSymptomsEn: [
      "Core body temperature reaching 104°F (40°C) or higher.",
      "Sweating stops abruptly leaving skin hot, flushed, and bone-dry.",
      "Delirium, bizarre behavior, seizures, or deep coma.",
      "Complete cessation of urination or dark concentrated output.",
    ],
  },
  "bone-fracture-and-dislocation-first-aid": {
    stepsEn: [
      {
        stepNumber: 1,
        titleEn: "Keep the injured limb completely still (Do Not Move)",
        descriptionEn:
          "Do not move or bend the suspected fractured arm or leg. Stabilize it exactly in the position found so sharp bone ends do not slice nearby blood vessels or nerves.",
      },
      {
        stepNumber: 2,
        titleEn: "Construct and secure a firm Splint",
        descriptionEn:
          "Place a wooden board, rigid ruler, thick cardboard, or rolled newspaper along both sides spanning the joints above and below the fracture, and tie gently with cotton strips.",
      },
      {
        stepNumber: 3,
        titleEn: "Apply cloth-wrapped cold Ice Packs",
        descriptionEn:
          "Hold a towel-wrapped ice pack around the injured site for 10–15 minutes per hour to curb swelling and acute pain.",
      },
      {
        stepNumber: 4,
        titleEn: "Cover Open Fractures cleanly without pushing bone inside",
        descriptionEn:
          "If broken bone pierces through the skin (Open Fracture), never push the bone back in; drape sterile gauze lightly over the wound to prevent infection.",
      },
      {
        stepNumber: 5,
        titleEn: "Transport safely to an Orthopedic Trauma Center",
        descriptionEn:
          "Lay the patient carefully inside an ambulance and transfer to Feni Sadar Hospital or an orthopedic trauma center for digital X-ray and casting.",
      },
    ],
    prohibitedActionsEn: [
      "Never forcefully pull, twist, or try to straighten a deformed limb—this can tear major arteries and trigger massive internal bleeding.",
      "Do not apply hot compresses, massage oil, pain balm, or ointment over a fracture site.",
      "Avoid untrained bone-setters or quack masseurs; improper alignment can cause lifelong deformity and disability.",
      "Do not allow the patient to bear weight, stand, or walk on an injured leg.",
    ],
    redFlagSymptomsEn: [
      "Absent pulse below the fracture or fingers/toes turning bluish and ice-cold (vascular compromise).",
      "Bone piercing openly through broken skin (Open / Compound Fracture).",
      "Complete numbness, tingling, or paralysis in fingers or toes.",
    ],
  },
};
