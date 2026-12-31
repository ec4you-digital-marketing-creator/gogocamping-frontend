// The text of every policy page (/policies/ and /policies/<slug>/). Change a rule here and every page follows.
// Links inside the text are written as [words](address).

export const UPDATED = "31 December 2026";

// Fill these in when known: a line that is empty is not shown on the website.
export const BUSINESS = {
  legalName: "",
  address: "",
  gstin: "",
  grievanceOfficer: "",
  email: "camp@gogojawadhu.in",
  phone: "+91 89258 42250",
  phoneLink: "+918925842250",
};

export const POLICIES = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    group: "Your information",
    short: "We collect only what we need to run your stay, we never sell it, and you can ask us to correct or delete it.",
    sections: [
      { title: "What we collect", list: [
        "Booking details: the team leader’s name, phone, alternate phone, email and state; the name, age and phone of other campers; meal choices, events and check-in date.",
        "Identity proof: a photo of a government ID for each camper. For Aadhaar we also note the last four digits given for the team leader.",
        "Children under 4: date of birth and meal needs, given by the parent or guardian who books.",
        "If you sign in with Google: the name and email address of your Google account.",
        "Payment record: the method, amount and status of your payment.",
        "Messages, newsletter sign-ups, and notes you choose to write for our blog.",
      ] },
      { title: "Why we use it", list: [
        "To confirm your booking, plan tents and meals, and contact you about your stay.",
        "To check who is staying at the campsite, for safety and for records the law asks for.",
        "To check payments, give receipts and answer complaints.",
        "To send news and offers, only if you asked for them. You can stop them at any time.",
      ] },
      { title: "Identity documents", list: [
        "ID photos have no public web address. Only authorised members of our team can open them.",
        "You may send a masked Aadhaar, which hides the first eight digits.",
        "If you do not want to share Aadhaar, contact us before check-in to use another government photo ID.",
        "We keep ID photos only as long as they are needed for your stay and for any record the law requires.",
      ] },
      { title: "Who else sees it", list: [
        "We do not sell or rent your information.",
        "Services that help us run the website, messages and payments handle the details needed for that work.",
        "We share information with police, medical teams or other authorities when the law requires it or in an emergency.",
        "Camper notes are public. The name and words you write there can be read by anyone.",
      ] },
      { title: "On your device", text: "The website saves some booking details in your browser, so that your bookings and choices are there when you come back. Clearing your browser data removes them. On a shared computer, please clear them after booking." },
      { title: "Your choices", list: [
        "Ask for a copy of your information, or ask us to correct or delete it.",
        "Withdraw a consent you gave. We may be unable to host a camper whose identity cannot be checked.",
        "We may have to keep some records, such as invoices, for the time the law sets.",
        "Write to us as shown in the [Grievance Redressal Policy](/policies/grievance-redressal/).",
      ] },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    group: "Your information",
    short: "These terms, together with our other policies, are the agreement between you and GOGOCamping.",
    sections: [
      { title: "Who can book", list: [
        "The person who books must be 18 or older and becomes the team leader.",
        "The team leader accepts these terms for the whole group and shares them with every camper.",
        "Campers under 18 must stay with a parent, guardian or responsible adult.",
      ] },
      { title: "What you are booking", list: [
        "A camping stay at GOGO KT in the Jawadhu Hills, with the tent, meals and activities shown for your package at the time of booking.",
        "This is an off-grid camp, not a resort. There is no Wi-Fi, no electricity at camp and no water heater. Toilets and bathrooms are shared, and mobile signal is weak.",
        "Photos show the place in different seasons. The view, weather and night sky will vary.",
        "Tents are given based on group size and what is available.",
      ] },
      { title: "Your part", list: [
        "Give correct details, and tell us soon if something changes.",
        "Follow the [Campsite Rules](/policies/campsite-rules/) and the instructions of our team.",
        "Pay for damage or loss that you or your group cause to our tents, equipment or property, beyond normal wear.",
        "Do not resell a booking or use the website in a way that harms it or other guests.",
      ] },
      { title: "Our part", list: [
        "Provide the stay you booked with reasonable care.",
        "Tell you as early as we can if a date or an important part of your stay has to change.",
      ] },
      { title: "Photos and content", list: [
        "The text, photos and designs on this website belong to GOGOCamping or are used with permission. Please ask before using them.",
        "We ask for your permission before using a photo in which you can be recognised for our promotion.",
        "We may remove notes that are offensive, false or that reveal someone’s private details.",
      ] },
      { title: "Changes and law", list: [
        "We may update these policies. The version shown when you booked applies to that booking, unless the law requires a change.",
        "Indian law applies. Nothing here takes away rights you have under the Consumer Protection Act, 2019 or any other law.",
      ] },
    ],
  },
  {
    slug: "booking",
    title: "Booking Policy",
    group: "Booking and payment",
    short: "Choose a date, tell us who is coming, pay in full, and keep your ticket for check-in.",
    sections: [
      { title: "Making a booking", list: [
        "Book on our [booking page](/rental/). Read and accept the booking policy before you start.",
        "The calendar shows the places left each day. A full or closed day cannot be booked.",
        "Give the names and phone numbers of all campers, and choose Veg or Non-Veg meals for each person.",
        "Once you book and pay, there is no refund if you cancel.",
        "You get a booking number and a ticket that you can download as a PDF. We may contact you to confirm the details.",
        "If your payment does not reach us, we will contact you before the booking is cancelled.",
      ] },
      { title: "Weekdays and big groups", list: [
        "Monday to Friday may be kept for larger groups. The calendar shows which days are open to you.",
        "For 100 or more people, stays of 2 or more days, or groups of 25 or more bikers, contact us on WhatsApp before booking.",
      ] },
      { title: "Children under 4", list: [
        "Children who are under 4 on the check-in date stay free and are not counted as campers.",
        "Enter each child’s date of birth and bring age proof, such as a birth certificate or Aadhaar.",
        "A child who is 4 or older on the check-in date is charged as a camper.",
      ] },
      { title: "Identity proof", list: [
        "Every camper must have a valid government photo ID.",
        "The team leader adds an ID while booking. Other campers get a link on WhatsApp before check-in to upload theirs.",
        "The [Privacy Policy](/policies/privacy/) explains how we look after these documents.",
      ] },
      { title: "Events and activities", text: "Events and activities you add are free unless a price is shown. They depend on weather, season, safety and the number of places." },
      { title: "When we may refuse a booking", text: "We may refuse or cancel a booking when details are false, a payment is not genuine, or the stay would be unsafe or against the law. We will tell you the reason." },
    ],
  },
  {
    slug: "payment",
    title: "Payment Policy",
    group: "Booking and payment",
    short: "Pay the full amount when you book. A paid booking is not refunded if you cancel.",
    sections: [
      { title: "How to pay", list: [
        "Pay the full amount at the time of booking, using one of the methods shown on the payment screen.",
        "All prices and payments are in Indian rupees.",
        "Once you have paid, there is no refund if you cancel. See the [Refund Policy](/policies/refund/).",
        "Check the name and amount in your UPI or bank app before you approve a payment.",
      ] },
      { title: "Confirming your payment", list: [
        "We match each payment with our bank or UPI account. Keep the transaction number until your stay is over.",
        "If money left your account but you have no booking number, do not pay again. Contact us with the transaction number.",
        "If you paid twice, we return the extra payment in full.",
      ] },
      { title: "Receipt", text: "Your ticket / receipt shows the amount paid and the GST included in it. If you need your business details on the invoice, tell us before check-in." },
      { title: "Stay safe", list: [
        "Our team will never ask for your OTP, UPI PIN, CVV or banking password.",
        "Pay only through this website or to an account confirmed by us on our official number.",
      ] },
    ],
  },
  {
    slug: "pricing",
    title: "Pricing Policy",
    group: "Booking and payment",
    short: "The price is per person and includes GST. The total you see before paying is the total you pay.",
    sections: [
      { title: "What the price covers", list: [
        "Prices are per person for a one-night stay and include GST.",
        "The package includes the tent stay, meals and activities listed on the [booking page](/rental/).",
        "Nothing is added to the total after you reach the payment screen.",
      ] },
      { title: "What it does not cover", list: [
        "Travel to and from the campsite.",
        "Food, equipment or services you ask for beyond your package. We tell you the price before you agree.",
        "Personal expenses, medical costs and travel insurance.",
      ] },
      { title: "Group rates", text: "Larger groups pay a lower rate per person. The rate for your group size appears on the booking page as you add campers." },
      { title: "Your own tent", text: "You are welcome to bring your own tent. It does not reduce the package price at the moment." },
      { title: "Price changes", list: [
        "Prices can change with season, demand or cost. A change does not affect a booking that is already paid.",
        "If a wrong price is shown because of a clear mistake, we will contact you. You can pay the correct price or cancel for a full refund.",
      ] },
    ],
  },
  {
    slug: "cancellation",
    title: "Cancellation Policy",
    group: "Changes and refunds",
    short: "Once you book and pay, there is no refund if you cancel.",
    sections: [
      { title: "If you cancel", list: [
        "100% of the amount is deducted when you cancel a paid booking, whatever your reason.",
        "The same applies when some of your group cancel or leave early.",
        "Please still tell us, so that we do not waste food or hold a tent another camper could use.",
        "If only your date is a problem, see the [Rescheduling Policy](/policies/rescheduling/) before you cancel.",
      ] },
      { title: "How to cancel", text: "The team leader writes to us by WhatsApp or email with the booking number. The cancellation counts from the time we receive the message." },
      { title: "If we cancel", list: [
        "We may have to cancel for safety, severe weather, an official order, or a problem at the campsite.",
        "You can choose a new date at no extra charge or a full refund of what you paid to us.",
        "We will contact you as early as we can. We do not cover travel or other bookings you made yourself, except where the law says otherwise.",
      ] },
      { title: "If rules are broken", text: "A camper who is asked to leave for unsafe, illegal or abusive behaviour does not get a refund." },
    ],
  },
  {
    slug: "refund",
    title: "Refund Policy",
    group: "Changes and refunds",
    short: "Once you book and pay, there is no refund.",
    sections: [
      { title: "No refund after booking", list: [
        "The full amount is kept if you cancel, come late, leave early or do not arrive, whatever the reason.",
        "This applies to the whole group and to each camper in it.",
        "Please check your date, number of campers and meals before you pay.",
        "If you cannot come on your date, you may be able to move it. See the [Rescheduling Policy](/policies/rescheduling/).",
      ] },
      { title: "The only exceptions", text: "We return money only when the mistake or the cancellation is not yours:", table: { head: ["What happened", "What you get"], rows: [
        ["We cancel your stay", "A new date, or the full amount"],
        ["You paid twice, or paid too much", "The extra amount, in full"],
        ["Money was taken but no booking was made", "Full amount"],
        ["We could not provide an important part of your package", "A fair part of the price, based on what was missing"],
      ] } },
      { title: "How to ask, if an exception applies", text: "Send your booking number, the transaction number and what happened by WhatsApp or email. For a problem during your stay, tell the camp team straight away so that we can try to fix it there." },
      { title: "How the money comes back", list: [
        "We send approved refunds within 7 working days of approval, to the method you paid with.",
        "Your bank or UPI app may need a few more days to show it.",
        "We do not take a processing fee from these refunds.",
      ] },
      { title: "What is not refunded", text: "Changes in the view, cloud cover, missed meteor showers, or an optional free activity that could not run safely are part of being outdoors and are not refunded." },
    ],
  },
  {
    slug: "rescheduling",
    title: "Rescheduling Policy",
    group: "Changes and refunds",
    short: "You can move your booking once, free of charge, if you ask at least 7 days before check-in.",
    sections: [
      { title: "Changing your date", list: [
        "The team leader asks by WhatsApp or email at least 7 days before the check-in date.",
        "One change per booking is free. The new date must be within 6 months of the first date.",
        "The new date must have enough places for your group. Your change is complete only when we confirm it.",
        "If the price for the new date is higher, you pay the difference. If it is lower, the difference is not refunded.",
      ] },
      { title: "Less than 7 days before", text: "We have already planned food, tents and staff by then, so we usually cannot move the booking. For a medical emergency or a death in the family, please talk to us. We will help if we can." },
      { title: "Changing campers", list: [
        "You can replace a camper with someone else up to 24 hours before check-in. Send us the new name, phone and ID.",
        "Adding campers depends on places left and is charged at the current price.",
      ] },
      { title: "After a change", text: "A booking that has been moved at your request cannot be moved again. If you then cancel, the [Cancellation Policy](/policies/cancellation/) applies." },
      { title: "If we ask you to move", text: "When we need to change your date, there is no charge and it does not count as your one change. You can choose a full refund instead." },
    ],
  },
  {
    slug: "check-in-check-out",
    title: "Check-in & Check-out Policy",
    group: "At the campsite",
    short: "Check in from 12:00 noon. Check out by 11:00 AM the next day.",
    sections: [
      { title: "Times", list: [
        "Check-in starts at 12:00 noon on your booked date.",
        "Check-out is by 11:00 AM on the next day.",
        "Early arrival or late departure depends on the day. Please ask us first.",
        "Try to arrive before sunset. The last part of the road is rocky and the camp is kept dark.",
      ] },
      { title: "What to bring for check-in", list: [
        "Your ticket, as a PDF or on WhatsApp. Download it before you travel, because the signal is weak near camp.",
        "A valid government photo ID for every camper.",
        "Age proof for each child under 4.",
      ] },
      { title: "Road and parking", list: [
        "The final uphill drive from GOGO Enclave to GOGO KT takes about 5 minutes on a rocky road.",
        "If you have a low-clearance vehicle, tell us during the confirmation call so that we can arrange a solution.",
        "Park only where our team shows you. Lock your vehicle and do not leave valuables inside.",
      ] },
      { title: "If you are late", text: "Call or message us before you lose signal. Meals are served at set times, so a late group may miss a meal. If we hear nothing from you, see the [No-Show Policy](/policies/no-show/)." },
      { title: "Before you leave", list: [
        "Return tents, bedding and equipment to our team.",
        "Take your belongings and your waste with you.",
        "Tell us if you left something behind. We will try to find it, and you pay for sending it back.",
      ] },
    ],
  },
  {
    slug: "no-show",
    title: "No-Show Policy",
    group: "Changes and refunds",
    short: "If you do not arrive and do not contact us, the booking ends without a refund.",
    sections: [
      { title: "What counts as a no-show", text: "A no-show is when nobody from your group has arrived by 10:00 PM on the check-in date and you have not told us that you are late." },
      { title: "What happens", list: [
        "The full amount is kept, and the booking cannot be moved to another date.",
        "We may release your tents and places.",
        "If part of your group does not come, there is no refund for the missing campers. The others can stay as planned.",
      ] },
      { title: "If you are delayed", text: "Contact us before 10:00 PM. We will hold your place for that night. The check-out time stays the same." },
      { title: "When it is not your fault", text: "If a road closure, natural disaster or official order stops you from reaching us, contact us as soon as you can and send any proof you have. We treat this under the [Weather & Emergency Policy](/policies/weather-emergency/)." },
    ],
  },
  {
    slug: "campsite-rules",
    title: "Campsite Rules & Regulations",
    group: "At the campsite",
    short: "Keep the hill clean, dark and quiet, and look after the people around you.",
    sections: [
      { title: "Nature and waste", list: [
        "Leave no trace. Carry back what you bring, and do not leave plastic behind.",
        "Do not cut trees or plants, feed or disturb wildlife, or go past the forest boundary without our team.",
        "Take care with water. It is limited on the hill.",
      ] },
      { title: "Noise and light", list: [
        "Quiet hours start at 11:00 PM and last until morning.",
        "No loud music outside the permitted campfire time.",
        "No bright lights or tube lights. Use a torch only when you need it and point it down.",
      ] },
      { title: "Fire", list: [
        "Light a fire only in the places our team shows you, and never leave it alone.",
        "No flame, stove or smoking inside or near a tent.",
        "Fireworks and sky lanterns are not allowed.",
      ] },
      { title: "Children and pets", list: [
        "An adult must watch children at all times, above all near water, fire, vehicles and rocky ground.",
        "Pets are welcome. Tell us in advance, keep them under control, and clean up after them.",
        "Owners are responsible for any harm or damage their pet causes.",
      ] },
      { title: "Not allowed", list: [
        "Illegal drugs, weapons, or anything else banned by law.",
        "Harassment, fighting, or entering another camper’s tent without permission.",
        "Drunken behaviour that disturbs or endangers others, and drinking before kayaking, trekking or driving.",
        "Visitors who are not part of the booking, unless our team agrees.",
        "Drones, unless our team agrees and you follow the flying rules.",
      ] },
      { title: "If someone breaks a rule", text: "We usually ask first. For serious, repeated or dangerous behaviour we may ask the person to leave without a refund, and we may call the police where needed." },
    ],
  },
  {
    slug: "safety-liability",
    title: "Safety & Liability Policy",
    group: "Safety and support",
    short: "Outdoor stays carry natural risks. We take reasonable care, and we need you to do the same.",
    sections: [
      { title: "Know the risks", text: "The camp has rocky and uneven ground, dark paths, open water nearby, insects and wildlife, changing weather and weak mobile signal. By booking, you accept these normal risks of camping outdoors." },
      { title: "Before you come", list: [
        "Tell us about medical conditions, allergies, pregnancy or mobility needs that could matter during your stay.",
        "Bring your regular medicines, sturdy footwear, a torch, a charged power bank and warm layers.",
        "Consider travel or medical insurance. Our price does not include it.",
      ] },
      { title: "Activities", list: [
        "Join an activity only if you are fit for it. You can say no at any time.",
        "Wear a life jacket for kayaking, and enter the water only when our team says it is safe.",
        "Trek only with our team or a local guide, and stay with the group.",
        "Our team may stop or change an activity for safety.",
      ] },
      { title: "In an emergency", list: [
        "Tell the nearest member of our team at once.",
        "Call 112 for any emergency or 108 for an ambulance.",
        "We help you get medical care. You pay for treatment and transport unless the law says we must.",
      ] },
      { title: "Your belongings", text: "Keep valuables with you or leave them at home. We are not responsible for loss or theft, unless it was caused by our negligence." },
      { title: "Responsibility", list: [
        "Children and pets come at the risk of the adults with them and must be watched.",
        "We are not responsible for harm caused by your own actions, by other guests, by ignoring instructions, or by natural events we could not reasonably prevent.",
        "This does not limit our responsibility for our own negligence, or any other responsibility the law does not let us exclude.",
      ] },
    ],
  },
  {
    slug: "weather-emergency",
    title: "Weather & Emergency Policy",
    group: "Safety and support",
    short: "Normal rain is part of camping. If it becomes unsafe, we stop the stay and offer a new date or a refund.",
    sections: [
      { title: "Normal weather", list: [
        "Light rain, cloud, wind, heat or cold does not cancel a stay, and there is no refund for it.",
        "Stargazing, campfires, kayaking and treks depend on the weather. We may change the time or offer something else.",
        "July to September brings deep rain, and dates are limited.",
      ] },
      { title: "Unsafe weather", text: "We may close the camp for heavy rain, storms, lightning, floods, landslides, forest fire or an official warning. We decide this for your safety, using the conditions at camp and advice from the authorities." },
      { title: "What you get", table: { head: ["When the camp closes", "Your choice"], rows: [
        ["Before check-in", "A new date at no extra charge, or a full refund"],
        ["During your stay", "A new date, or a refund for the part you could not use"],
        ["An official order stops travel to the camp", "A new date at no extra charge, or a full refund"],
      ] } },
      { title: "During an emergency", list: [
        "Follow our team straight away, including if we ask you to move or leave the camp.",
        "Stay with your group, so that everyone can be counted.",
        "Keep away from trees, water and open high ground during lightning.",
        "Call 112 for emergency help.",
      ] },
      { title: "Before you travel", text: "Check the forecast and messages from us on the day you travel. If you feel the road is unsafe, stop and call us." },
    ],
  },
  {
    slug: "grievance-redressal",
    title: "Grievance Redressal Policy",
    group: "Safety and support",
    short: "Tell us what went wrong. We reply within 48 hours and aim to settle it within one month.",
    sections: [
      { title: "Step 1: Tell the camp team", text: "During your stay, speak to our team first. Most problems with tents, food or noise can be fixed the same day." },
      { title: "Step 2: Write to us", contact: true, text: "Write to the Grievance Officer. Give your booking number, phone number, what happened, any photos, and what you would like us to do." },
      { title: "What happens next", list: [
        "We confirm that we received your complaint within 48 hours.",
        "We look into it fairly and may ask you for more details.",
        "We aim to give you a final answer within one month of receiving it.",
        "Making a complaint never affects your stay or a later booking.",
      ] },
      { title: "Privacy complaints", text: "Use the same contact to ask about your personal information, or to correct or delete it. Write “Privacy” in the subject." },
      { title: "If you are not satisfied", text: "You can contact the National Consumer Helpline on 1915 or at [consumerhelpline.gov.in](https://consumerhelpline.gov.in/), or go to a consumer commission. You do not need our permission to do this." },
    ],
  },
];

export const GROUPS = ["Your information", "Booking and payment", "Changes and refunds", "At the campsite", "Safety and support"].map((name) => ({
  name,
  policies: POLICIES.filter((policy) => policy.group === name),
}));
