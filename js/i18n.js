/* Khmer UI translation layer.
   English text is the source; when the language is Khmer every rendered text node and
   placeholder/title/aria-label is looked up here (exact match, then regex patterns,
   then " · " / " — " segments). Names, notes and typed data have no entry and stay as-is. */
(function () {
  const D = {
    /* shell, dashboard */
    'Collected by hour': 'ប្រាក់ប្រមូលបានតាមម៉ោង', 'Paid receipts in this shift': 'បង្កាន់ដៃបានបង់ក្នុងវេននេះ',
    'Membership · Phnom Penh': 'សមាជិកភាព · ភ្នំពេញ', 'Admin view.': 'ទិដ្ឋភាពអ្នកគ្រប់គ្រង។', 'Front Desk view.': 'ទិដ្ឋភាពផ្នែកទទួលភ្ញៀវ។', 'Coach view.': 'ទិដ្ឋភាពគ្រូបង្វឹក។',
    'Full access: plans & promos, users & permissions, all receipts and income, approvals.': 'សិទ្ធិពេញលេញ៖ គម្រោង និងប្រូម៉ូសិន អ្នកប្រើប្រាស់ និងសិទ្ធិ បង្កាន់ដៃ និងចំណូលទាំងអស់ ការអនុម័ត។',
    'Executive overview': 'ទិដ្ឋភាពទូទៅសម្រាប់ថ្នាក់ដឹកនាំ', 'Inside now': 'កំពុងនៅក្នុងក្លឹប', 'live from card gate': 'ផ្ទាល់ពីច្រកស្កេនកាត', 'Income today': 'ចំណូលថ្ងៃនេះ', 'Income this month': 'ចំណូលខែនេះ',
    'Pending freezes': 'សំណើផ្អាកកំពុងរង់ចាំ', 'need approval': 'ត្រូវការអនុម័ត', 'Access leakage & upsell': 'ការលេចធ្លាយសិទ្ធិ និងឱកាសលក់បន្ថែម',
    'Denied card taps in the last 7 days. Tier and quota denials are upgrade opportunities; overrides are staff exceptions.': 'ការស្កេនកាតដែលត្រូវបានបដិសេធក្នុង ៧ ថ្ងៃចុងក្រោយ។ ការបដិសេធតាមគម្រោង និងកូតា គឺជាឱកាសដំឡើងគម្រោង ការអនុញ្ញាតពិសេសគឺជាករណីលើកលែងរបស់បុគ្គលិក។',
    'View tracker': 'មើលការតាមដាន', 'Denied attempts': 'ការព្យាយាមត្រូវបានបដិសេធ', 'last 7 days': '៧ ថ្ងៃចុងក្រោយ', 'Tier restricted': 'ដាក់កម្រិតតាមគម្រោង', 'plan doesn’t include it': 'គម្រោងមិនរួមបញ្ចូល', 'Quota exceeded': 'លើសកូតា', 'monthly limit hit': 'ដល់កម្រិតកំណត់',
    'Expired / frozen': 'ផុតកំណត់ / ផ្អាក', 'renewal follow-up': 'តាមដានការបន្ត', 'Staff overrides': 'ការអនុញ្ញាតពិសេសដោយបុគ្គលិក', 'admitted manually': 'អនុញ្ញាតដោយដៃ', 'Upsell potential': 'សក្តានុពលលក់បន្ថែម',
    'Member': 'សមាជិក', 'Blocked at': 'ត្រូវបានរារាំងនៅ', 'Denials (30d)': 'ការបដិសេធ (៣០ថ្ងៃ)', 'Suggested upgrade': 'ការដំឡើងដែលណែនាំ', 'Live promos': 'ប្រូម៉ូសិនកំពុងដំណើរការ', 'All plans': 'គ្រប់គម្រោង',
    'Freeze requests': 'សំណើផ្អាកសមាជិកភាព', 'PENDING': 'កំពុងរង់ចាំ', 'Open queue': 'បើកបញ្ជី', 'Notifications': 'ការជូនដំណឹង',
    /* onboarding */
    'Member onboarding & checkout': 'ចុះឈ្មោះសមាជិក និងទូទាត់', 'One screen: member details, family, plan, promo, discount and payment — then a Club Access Card is issued.': 'ក្នុងអេក្រង់តែមួយ៖ ព័ត៌មានសមាជិក គ្រួសារ គម្រោង ប្រូម៉ូសិន បញ្ចុះតម្លៃ និងការទូទាត់ — បន្ទាប់មកចេញកាតចូលក្លឹប។',
    'New member': 'សមាជិកថ្មី', 'Renew existing': 'បន្តសមាជិកភាព', 'Add photo (optional)': 'បន្ថែមរូបថត (ស្រេចចិត្ត)', 'Preview only — stored in this browser': 'មើលជាមុនប៉ុណ្ណោះ — រក្សាទុកក្នុងកម្មវិធីរុករកនេះ', 'Full name *': 'ឈ្មោះពេញ *', 'Phone *': 'ទូរស័ព្ទ *',
    'Family dependents': 'អ្នកអាស្រ័យក្នុងគ្រួសារ', 'Add dependent': 'បន្ថែមអ្នកអាស្រ័យ', 'Membership plan': 'គម្រោងសមាជិកភាព', 'Individual': 'បុគ្គល', 'Monthly': 'ប្រចាំខែ', 'Yearly': 'ប្រចាំឆ្នាំ', 'Promo & discount': 'ប្រូម៉ូសិន និងបញ្ចុះតម្លៃ',
    'Plan promo': 'ប្រូម៉ូសិនគម្រោង', '(configured by Admin — read-only for you)': '(កំណត់ដោយអ្នកគ្រប់គ្រង — អ្នកអាចមើលបានតែប៉ុណ្ណោះ)', 'No promo': 'គ្មានប្រូម៉ូសិន', 'External / checkout discount': 'ការបញ្ចុះតម្លៃខាងក្រៅ / ពេលទូទាត់', 'No external discount': 'គ្មានការបញ្ចុះតម្លៃខាងក្រៅ',
    'Student (10%)': 'និស្សិត (10%)', 'Corporate partner (10%)': 'ដៃគូក្រុមហ៊ុន (10%)', 'Member referral ($10)': 'សមាជិកណែនាំ ($10)', 'Custom amount…': 'ចំនួនផ្ទាល់ខ្លួន…',
    'Front Desk discounts are capped at 20% of the plan price; Admin can override.': 'ការបញ្ចុះតម្លៃរបស់ផ្នែកទទួលភ្ញៀវកំណត់ត្រឹម 20% នៃតម្លៃគម្រោង អ្នកគ្រប់គ្រងអាចកែបាន។',
    'Payment': 'ការទូទាត់', 'Cash': 'សាច់ប្រាក់', 'Card': 'កាត', 'Price breakdown': 'ការវិភាគតម្លៃ', 'Total due': 'សរុបត្រូវបង់', 'Complete payment & issue card': 'បញ្ចប់ការទូទាត់ និងចេញកាត',
    'Show this KHQR to the member. Confirm once the bank app shows success. Amount:': 'បង្ហាញ KHQR នេះដល់សមាជិក។ បញ្ជាក់នៅពេលកម្មវិធីធនាគារបង្ហាញជោគជ័យ។ ចំនួន៖',
    /* kiosk */
    'Self-service gate (kiosk)': 'ច្រកបម្រើខ្លួនឯង (ឃីអូស)', 'Main entrance': 'ច្រកចូលមេ', 'Free-weights zone': 'តំបន់ដុំដែក', 'Machine zone': 'តំបន់ម៉ាស៊ីន', 'Steam / Sauna': 'ស្ទុង / ស៊ីម', 'Swimming pool': 'អាងហែលទឹក', 'Tennis courts': 'ទីលានវាយកូនបាល់', 'Recovery lounge': 'បន្ទប់សម្រាក',
    'Tap your club card': 'ស្កេនកាតក្លឹបរបស់អ្នក', 'Type the card ID below to simulate a tap': 'វាយលេខកាតខាងក្រោមដើម្បីសាកល្បងការស្កេន', 'Club card ID': 'លេខកាតក្លឹប', 'Tap card': 'ស្កេនកាត', 'Demo cards': 'កាតសាកល្បង',
    'Check-ins today': 'ចូលថ្ងៃនេះ', 'INSIDE roster': 'បញ្ជីអ្នកកំពុងនៅក្នុង', 'Live activity': 'សកម្មភាពផ្ទាល់', 'CHECK-IN': 'ចូល', 'CHECK-OUT': 'ចេញ', 'DENIED': 'បដិសេធ', 'INSIDE': 'ក្នុងក្លឹប', 'OUTSIDE': 'ក្រៅក្លឹប', 'EXPIRED': 'ផុតកំណត់', 'FROZEN': 'ផ្អាក', 'ACTIVE': 'សកម្ម',
    'Access denied': 'បដិសេធការចូល', 'Inside': 'ក្នុងក្លឹប', 'Outside': 'ក្រៅក្លឹប', 'Expired': 'ផុតកំណត់', 'Frozen': 'ផ្អាក', 'Silver plan': 'គម្រោងស៊ីលវើរ',
    'TIER_RESTRICTED': 'ដាក់កម្រិតតាមគម្រោង', 'QUOTA_EXCEEDED': 'លើសកូតា', 'TIER RESTRICTED': 'ដាក់កម្រិតតាមគម្រោង', 'QUOTA EXCEEDED': 'លើសកូតា',
    /* members */
    'Onboard member': 'ចុះឈ្មោះសមាជិក', 'Review and decide. Tier limits: Silver 14d · Gold Family 30d · Platinum 60d': 'ពិនិត្យ និងសម្រេច។ ដែនកំណត់៖ ស៊ីលវើរ 14ថ្ងៃ · ហ្គោល្ដគ្រួសារ 30ថ្ងៃ · ផ្លាទីន 60ថ្ងៃ',
    'Plan': 'គម្រោង', 'Status': 'ស្ថានភាព', 'Expires': 'ផុតកំណត់', 'Family': 'គ្រួសារ', 'Actions': 'សកម្មភាព', 'Dependent': 'អ្នកអាស្រ័យ',
    'Silver': 'ស៊ីលវើរ', 'Gold': 'ហ្គោល្ដ', 'Gold Family': 'ហ្គោល្ដគ្រួសារ', 'Platinum': 'ផ្លាទីន',
    /* classes */
    'Schedule classes and courts, manage coaches and watch capacity. Capacity is enforced on every booking.': 'កំណត់ម៉ោងថ្នាក់ និងទីលាន គ្រប់គ្រងគ្រូបង្វឹក និងតាមដានសមត្ថភាព។ សមត្ថភាពត្រូវបានអនុវត្តគ្រប់ការកក់។',
    'Create class': 'បង្កើតថ្នាក់', 'Sessions this week': 'វគ្គសិក្សាសប្តាហ៍នេះ', 'scheduled': 'បានកំណត់', 'Booked seats': 'កៅអីបានកក់', 'across the week': 'ក្នុងសប្តាហ៍', 'Fill rate': 'អត្រាពេញ', 'average capacity used': 'សមត្ថភាពប្រើជាមធ្យម', 'Cancelled': 'បានលុបចោល', 'this week': 'សប្តាហ៍នេះ',
    'Today': 'ថ្ងៃនេះ', 'All coaches': 'គ្រូបង្វឹកទាំងអស់', 'All statuses': 'ស្ថានភាពទាំងអស់', 'OPEN': 'បើក', 'TEACHING NOW': 'កំពុងបង្រៀន', 'FULL': 'ពេញ', 'COMPLETED': 'បានបញ្ចប់', 'CANCELLED': 'បានលុបចោល', 'Classes & courts': 'ថ្នាក់ និងទីលាន', 'Courts': 'ទីលាន', 'Show completed': 'បង្ហាញដែលបានបញ្ចប់',
    'List': 'បញ្ជី', 'Calendar': 'ប្រតិទិន', 'Date & time': 'កាលបរិច្ឆេទ និងម៉ោង', 'Class': 'ថ្នាក់', 'Room': 'បន្ទប់', 'Coach': 'គ្រូបង្វឹក', 'Capacity': 'សមត្ថភាព', 'Court': 'ទីលាន', 'Type': 'ប្រភេទ', 'View': 'ទិដ្ឋភាព',
    'Studio A': 'ស្ទូឌីយ៉ូ A', 'Studio B': 'ស្ទូឌីយ៉ូ B', 'Gym floor': 'ជាន់កីឡា', 'Tennis court 1': 'ទីលានវាយកូនបាល់ 1', 'Tennis court 2': 'ទីលានវាយកូនបាល់ 2',
    'Previous week': 'សប្តាហ៍មុន', 'Next week': 'សប្តាហ៍ក្រោយ', 'Search class, coach, room': 'ស្វែងរកថ្នាក់ គ្រូបង្វឹក បន្ទប់', 'Search sessions': 'ស្វែងរកវគ្គ', 'Open roster': 'បើកបញ្ជីឈ្មោះ', 'Book member': 'កក់សមាជិក', 'Assign substitute coach': 'កំណត់គ្រូបង្វឹកជំនួស', 'Cancel session': 'លុបចោលវគ្គ',
    /* user & access */
    'Club setup, staff accounts and what each role is allowed to do.': 'ការរៀបចំក្លឹប គណនីបុគ្គលិក និងអ្វីដែលតួនាទីនីមួយៗអាចធ្វើបាន។', 'Club, Branches & Rooms': 'ក្លឹប សាខា និងបន្ទប់', 'Users': 'អ្នកប្រើប្រាស់', 'Roles & Permissions': 'តួនាទី និងសិទ្ធិ', 'Audit Log': 'កំណត់ហេតុសវនកម្ម',
    'Gym · Pool · Tennis · Phnom Penh, Cambodia': 'កីឡដ្ឋាន · អាងហែលទឹក · វាយកូនបាល់ · ភ្នំពេញ កម្ពុជា', 'Phone': 'ទូរស័ព្ទ', 'Email': 'អ៊ីមែល', 'Staff': 'បុគ្គលិក', 'Club Locations & Rooms': 'ទីតាំងក្លឹប និងបន្ទប់', 'Single-branch mode, ready to add more locations': 'របៀបសាខាតែមួយ រួចរាល់ដើម្បីបន្ថែមទីតាំងថែមទៀត',
    'Add New Branch': 'បន្ថែមសាខាថ្មី', 'Primary Branch': 'សាខាចម្បង', 'Contact': 'ទំនាក់ទំនង', 'Operating hours': 'ម៉ោងបើក', 'KHQR merchant': 'អាជីវករ KHQR', 'Active users': 'អ្នកប្រើសកម្ម', 'Rooms & studios': 'បន្ទប់ និងស្ទូឌីយ៉ូ', 'Add Room': 'បន្ថែមបន្ទប់', 'Active': 'សកម្ម', 'Maintenance': 'កំពុងជួសជុល',
    'With one branch, branch filters and selectors stay hidden to keep the interface simple.': 'ពេលមានសាខាតែមួយ តម្រង និងអ្នកជ្រើសរើសសាខាត្រូវបានលាក់ដើម្បីឱ្យចំណុចប្រទាក់សាមញ្ញ។', 'Edit club info': 'កែព័ត៌មានក្លឹប', 'Edit branch info': 'កែព័ត៌មានសាខា',
    /* plans */
    'Manage membership plans and the promos that apply to them.': 'គ្រប់គ្រងគម្រោងសមាជិកភាព និងប្រូម៉ូសិនដែលអនុវត្តលើគម្រោងទាំងនោះ។', 'Plans': 'គម្រោង', 'Promo Codes & Discounts': 'លេខកូដប្រូម៉ូសិន និងការបញ្ចុះតម្លៃ', 'Entitlements & access': 'សិទ្ធិប្រើប្រាស់ និងការចូល', 'New plan': 'គម្រោងថ្មី',
    '/ month': '/ ខែ', 'Max freeze:': 'ផ្អាកអតិបរមា៖', '· Dependents:': '· អ្នកអាស្រ័យ៖', 'Access entitlements': 'សិទ្ធិប្រើប្រាស់', 'Plan entitlements': 'សិទ្ធិប្រើប្រាស់តាមគម្រោង',
    'Locker': 'ទូដាក់អីវ៉ាន់', 'Free Weights': 'ដុំដែក', 'Powered Machines': 'ម៉ាស៊ីនប្រើភ្លើង', 'Swimming Pool': 'អាងហែលទឹក', 'Tennis Courts': 'ទីលានវាយកូនបាល់', 'Recovery / Add-ons': 'ការស្តារ / បន្ថែម', 'Optional': 'ស្រេចចិត្ត', 'Priority booking': 'អាទិភាពក្នុងការកក់', 'Unlimited / Priority': 'គ្មានដែនកំណត់ / អាទិភាព', 'Unlimited': 'គ្មានដែនកំណត់', 'Quota': 'កូតា', 'Limited': 'កំណត់',
    'Capability / Equipment': 'សមត្ថភាព / បរិក្ខារ', 'Family seats · Freeze days': 'កៅអីគ្រួសារ · ថ្ងៃផ្អាក', 'Edit rules': 'កែច្បាប់', 'Create Promo Code': 'បង្កើតលេខកូដប្រូម៉ូសិន', 'Create plan': 'បង្កើតគម្រោង', 'Save plan': 'រក្សាទុកគម្រោង', 'Details': 'ព័ត៌មានលម្អិត', 'Pricing': 'តម្លៃ', 'Monthly ($)': 'ប្រចាំខែ ($)', 'Yearly ($)': 'ប្រចាំឆ្នាំ ($)',
    'Limits & access': 'ដែនកំណត់ និងសិទ្ធិ', 'Max freeze (days)': 'ផ្អាកអតិបរមា (ថ្ងៃ)', 'Max dependents': 'អ្នកអាស្រ័យអតិបរមា', 'Plan name *': 'ឈ្មោះគម្រោង *', 'Not included': 'មិនរួមបញ្ចូល', 'Add-on only': 'បន្ថែមតែប៉ុណ្ណោះ', 'Optional (add-on)': 'ស្រេចចិត្ត (បន្ថែម)', 'Included': 'រួមបញ្ចូល', 'Priority': 'អាទិភាព', 'Limited / quota': 'កំណត់ / កូតា',
    'per week': 'ក្នុងមួយសប្តាហ៍', 'per month': 'ក្នុងមួយខែ', 'Code': 'កូដ', 'Discount': 'បញ្ចុះតម្លៃ', 'Valid dates': 'កាលបរិច្ឆេទមានសុពលភាព', 'Usage': 'ការប្រើប្រាស់', 'Eligible plans': 'គម្រោងដែលមានសិទ្ធិ',
    /* receipts */
    'All receipts and executive income.': 'បង្កាន់ដៃទាំងអស់ និងចំណូលថ្នាក់ដឹកនាំ។', 'Receipts logged': 'បង្កាន់ដៃបានកត់ត្រា', 'Discounts given': 'ការបញ្ចុះតម្លៃបានផ្តល់', 'promos + external': 'ប្រូម៉ូសិន + ខាងក្រៅ', 'Monthly income': 'ចំណូលប្រចាំខែ', 'Last 6 months': '៦ ខែចុងក្រោយ', 'current month updates with new receipts': 'ខែបច្ចុប្បន្នកែប្រែតាមបង្កាន់ដៃថ្មី',
    'Revenue by plan': 'ចំណូលតាមគម្រោង', 'By method': 'តាមវិធីបង់ប្រាក់', 'All receipts': 'បង្កាន់ដៃទាំងអស់', 'Receipt': 'បង្កាន់ដៃ', 'Method': 'វិធីបង់ប្រាក់', 'Total': 'សរុប', 'Date': 'កាលបរិច្ឆេទ', 'Renewal': 'បន្តសមាជិកភាព', 'New': 'ថ្មី', 'Bar chart': 'ក្រាហ្វិកកំណត់',
    /* front desk / coach */
    'Onboarding & checkout, daily shift receipts, card monitor. Cannot create or edit promo rules, manage plans, or see executive financials.': 'ចុះឈ្មោះ និងទូទាត់ បង្កាន់ដៃវេនប្រចាំថ្ងៃ ម៉ូនីទ័រកាត។ មិនអាចបង្កើត ឬកែច្បាប់ប្រូម៉ូសិន គ្រប់គ្រងគម្រោង ឬមើលហិរញ្ញវត្ថុថ្នាក់ដឹកនាំបានទេ។',
    'Front desk shift': 'វេនផ្នែកទទួលភ្ញៀវ', 'Shift receipts': 'បង្កាន់ដៃវេន', 'self-service gate': 'ច្រកបម្រើខ្លួនឯង', 'applied at checkout': 'អនុវត្តពេលទូទាត់', 'Expiring ≤ 7 days': 'ជិតផុតកំណត់ ≤ ៧ ថ្ងៃ', 'renewal chances': 'ឱកាសបន្ត', 'Quick actions': 'សកម្មភាពរហ័ស',
    'Onboard a member': 'ចុះឈ្មោះសមាជិក', 'Open card monitor': 'បើកម៉ូនីទ័រកាត', 'Renew soon': 'ត្រូវបន្តឆាប់ៗ', 'Renew': 'បន្ត', 'Submit requests from a member profile. Only Admin can approve or reject.': 'ដាក់សំណើពីប្រវត្តិរូបសមាជិក។ មានតែអ្នកគ្រប់គ្រងទេដែលអាចអនុម័ត ឬបដិសេធ។',
    'Requires Admin to open this tab.': 'ត្រូវការអ្នកគ្រប់គ្រងដើម្បីបើកផ្ទាំងនេះ។', 'Requires Admin or Front Desk to open this tab.': 'ត្រូវការអ្នកគ្រប់គ្រង ឬផ្នែកទទួលភ្ញៀវដើម្បីបើកផ្ទាំងនេះ។', 'Daily shift receipts. Executive financials are Admin-only.': 'បង្កាន់ដៃវេនប្រចាំថ្ងៃ។ ហិរញ្ញវត្ថុថ្នាក់ដឹកនាំសម្រាប់តែអ្នកគ្រប់គ្រង។',
    "Today's shift receipts": 'បង្កាន់ដៃវេនថ្ងៃនេះ', 'Shift total': 'សរុបវេន', 'Executive financials locked.': 'ហិរញ្ញវត្ថុថ្នាក់ដឹកនាំត្រូវបានចាក់សោ។', 'Monthly income, plan revenue and the full receipt archive requires admin.': 'ចំណូលប្រចាំខែ ចំណូលតាមគម្រោង និងបណ្ណសារបង្កាន់ដៃពេញលេញ ត្រូវការអ្នកគ្រប់គ្រង។',
    'Card check-in / out roster and class bookings. No onboarding, billing or promos.': 'បញ្ជីស្កេនកាតចូល/ចេញ និងការកក់ថ្នាក់។ គ្មានការចុះឈ្មោះ ការចេញវិក្កយបត្រ ឬប្រូម៉ូសិនទេ។',
    'Coach overview': 'ទិដ្ឋភាពគ្រូបង្វឹក', 'My sessions': 'វគ្គរបស់ខ្ញុំ', 'today': 'ថ្ងៃនេះ', 'Booked members': 'សមាជិកបានកក់', 'across my sessions': 'ក្នុងវគ្គរបស់ខ្ញុំ', 'No-shows': 'អវត្តមាន', 'so far today': 'រហូតមកដល់ពេលនេះ', 'My day': 'ថ្ងៃរបស់ខ្ញុំ',
    'Your own sessions — open a roster to mark attendance.': 'វគ្គរបស់អ្នក — បើកបញ្ជីឈ្មោះដើម្បីកត់ត្រាវត្តមាន។',
    /* common */
    'Members tap their own Club Access Card at the gate: pick an access point, then tap. Cards are checked against the plan’s entitlements: expired, frozen, tier-restricted or over-quota taps are denied and logged.': 'សមាជិកស្កេនកាតចូលក្លឹបរបស់ខ្លួនផ្ទាល់នៅច្រក៖ ជ្រើសរើសចំណុចចូល រួចស្កេន។ កាតត្រូវបានពិនិត្យតាមសិទ្ធិនៃគម្រោង៖ កាតផុតកំណត់ ផ្អាក ដាក់កម្រិតតាមគម្រោង ឬលើសកូតា នឹងត្រូវបដិសេធ និងកត់ត្រា។',
    'Add a membership plan — it appears in checkout and promo eligibility straight away.': 'បន្ថែមគម្រោងសមាជិកភាព — វាបង្ហាញក្នុងការទូទាត់ និងសិទ្ធិប្រូម៉ូសិនភ្លាមៗ។', 'Yearly should not exceed 12× the monthly price.': 'តម្លៃប្រចាំឆ្នាំមិនគួរលើស 12× តម្លៃប្រចាំខែទេ។',
    'Enforced at the self-service card gate. Add-on and Optional need the member to have the add-on (member profile, Access). Family seats and freeze days are set under Limits.': 'អនុវត្តនៅច្រកស្កេនកាតបម្រើខ្លួនឯង។ របៀបបន្ថែម និងស្រេចចិត្ត ត្រូវការឱ្យសមាជិកមានការបន្ថែម (ប្រវត្តិរូបសមាជិក ផ្នែកសិទ្ធិចូល)។ កៅអីគ្រួសារ និងថ្ងៃផ្អាកកំណត់នៅក្រោមដែនកំណត់។',
    'Limit': 'កម្រិត', 'Label (optional)': 'ស្លាក (ស្រេចចិត្ត)', 'Create promo code': 'បង្កើតលេខកូដប្រូម៉ូសិន', 'Discounts apply to the plan price at checkout. Front Desk sees the code once it is live.': 'ការបញ្ចុះតម្លៃអនុវត្តលើតម្លៃគម្រោងពេលទូទាត់។ ផ្នែកទទួលភ្ញៀវនឹងឃើញកូដនៅពេលវាដំណើរការ។',
    'Code *': 'កូដ *', 'Percent %': 'ភាគរយ %', 'Amount $': 'ចំនួនទឹកប្រាក់ $', 'Discount (%)': 'បញ្ចុះតម្លៃ (%)', 'Valid from': 'មានសុពលភាពពី', 'Valid until': 'មានសុពលភាពដល់', 'Eligibility & limits': 'សិទ្ធិ និងដែនកំណត់', 'Usage limit': 'ដែនកំណត់ការប្រើប្រាស់', 'Leave empty for unlimited': 'ទុកទទេសម្រាប់គ្មានដែនកំណត់',
    'Inactive codes can’t be applied at checkout.': 'កូដដែលអសកម្មមិនអាចប្រើពេលទូទាត់បានទេ។', 'New user': 'អ្នកប្រើថ្មី', 'Create a staff login and choose what it can do.': 'បង្កើតគណនីចូលរបស់បុគ្គលិក ហើយជ្រើសរើសអ្វីដែលវាអាចធ្វើបាន។', 'User ID *': 'លេខសម្គាល់អ្នកប្រើ *', 'Phone number': 'លេខទូរស័ព្ទ',
    'Provide at least one of email or phone number.': 'សូមផ្តល់អ៊ីមែល ឬលេខទូរស័ព្ទយ៉ាងហោចណាស់មួយ។', 'Password *': 'ពាក្យសម្ងាត់ *', 'Confirm password *': 'បញ្ជាក់ពាក្យសម្ងាត់ *', 'Role *': 'តួនាទី *', 'Full access': 'សិទ្ធិពេញលេញ', 'Desk & billing': 'ផ្នែកទទួលភ្ញៀវ និងវិក្កយបត្រ', 'Classes & rosters': 'ថ្នាក់ និងបញ្ជីឈ្មោះ', 'Create user': 'បង្កើតអ្នកប្រើ',
    'Search name, user ID, email or phone': 'ស្វែងរកតាមឈ្មោះ លេខសម្គាល់ អ៊ីមែល ឬទូរស័ព្ទ', 'Search users': 'ស្វែងរកអ្នកប្រើ', 'Filter by role': 'ត្រងតាមតួនាទី', 'You cannot delete your own account': 'អ្នកមិនអាចលុបគណនីរបស់ខ្លួនឯងបានទេ', 'At least 8 characters': 'យ៉ាងហោចណាស់ 8 តួអក្សរ', 'Show or hide password': 'បង្ហាញ ឬលាក់ពាក្យសម្ងាត់', 'Re-enter password': 'បញ្ចូលពាក្យសម្ងាត់ម្តងទៀត',
    'Creates the class ready for booking in one step. Conflicts are checked automatically.': 'បង្កើតថ្នាក់ដែលរួចរាល់សម្រាប់ការកក់ក្នុងជំហានតែមួយ។ ការប៉ះទង្គិចត្រូវបានពិនិត្យដោយស្វ័យប្រវត្តិ។', 'Class details': 'ព័ត៌មានថ្នាក់', 'Class name': 'ឈ្មោះថ្នាក់', 'Assigned coach': 'គ្រូបង្វឹកដែលបានកំណត់', 'When & where': 'ពេលវេលា និងទីកន្លែង',
    'Start date': 'កាលបរិច្ឆេទចាប់ផ្តើម', 'End date': 'កាលបរិច្ឆេទបញ្ចប់', 'Start time': 'ម៉ោងចាប់ផ្តើម', 'End time': 'ម៉ោងបញ្ចប់', 'The class moves to COMPLETED automatically after its end time.': 'ថ្នាក់ប្តូរទៅបានបញ្ចប់ដោយស្វ័យប្រវត្តិបន្ទាប់ពីម៉ោងបញ្ចប់។', 'Room / studio': 'បន្ទប់ / ស្ទូឌីយ៉ូ', 'Capacity (max spots)': 'សមត្ថភាព (កន្លែងអតិបរមា)',
    'Repeat weekly': 'ធ្វើម្តងទៀតរៀងរាល់សប្តាហ៍', 'Create the same session on several days.': 'បង្កើតវគ្គដូចគ្នានៅច្រើនថ្ងៃ។', 'Eligible membership plans': 'គម្រោងសមាជិកភាពដែលមានសិទ្ធិ', 'Eligibility is based on an active membership only.': 'សិទ្ធិផ្អែកលើសមាជិកភាពសកម្មតែប៉ុណ្ណោះ។', 'Notifications sent automatically on Create': 'ការជូនដំណឹងផ្ញើដោយស្វ័យប្រវត្តិពេលបង្កើត',
    'Create Class': 'បង្កើតថ្នាក់', 'Back to classes': 'ត្រឡប់ទៅថ្នាក់', 'marked present': 'បានកត់វត្តមាន', 'marked no-show': 'បានកត់អវត្តមាន', 'waiting for a spot': 'កំពុងរង់ចាំកន្លែង', 'Not marked': 'មិនទាន់កត់', 'Save changes': 'រក្សាទុកការកែប្រែ', 'Renew / change plan': 'បន្ត / ប្តូរគម្រោង',
    'Facilities this member can use. Plan access is automatic; add extra access for this member only.': 'កន្លែងដែលសមាជិកនេះអាចប្រើបាន។ សិទ្ធិតាមគម្រោងគឺស្វ័យប្រវត្តិ ហើយអាចបន្ថែមសិទ្ធិពិសេសសម្រាប់សមាជិកនេះ។', 'Add access': 'បន្ថែមសិទ្ធិចូល', 'Access': 'សិទ្ធិចូល', 'Freeze now': 'ផ្អាកឥឡូវនេះ', 'Family membership': 'សមាជិកភាពគ្រួសារ', 'Dependent quota': 'កូតាអ្នកអាស្រ័យ',
    'Plan': 'គម្រោង', 'Save': 'រក្សាទុក', 'Close': 'បិទ', 'Delete': 'លុប', 'Edit': 'កែ', 'Create': 'បង្កើត', 'Confirm': 'បញ្ជាក់', 'Member Access': 'សិទ្ធិចូលរបស់សមាជិក', 'Access log': 'កំណត់ហេតុការចូល', 'Access point': 'ចំណុចចូល', 'Event': 'ព្រឹត្តិការណ៍', 'Denial reason': 'មូលហេតុបដិសេធ', 'Timestamp': 'ពេលវេលា',
    'Request': 'សំណើ', 'Pending approval': 'កំពុងរង់ចាំការអនុម័ត', 'Approved requests': 'សំណើដែលបានអនុម័ត', 'Request': 'សំណើ', 'Freeze period': 'រយៈពេលផ្អាក', 'Days': 'ថ្ងៃ', 'Reason': 'មូលហេតុ', 'Requested by': 'ស្នើដោយ', 'Approved by': 'អនុម័តដោយ',
    'Only Admin-approved freeze requests are listed here. Rejected requests are not listed.': 'បង្ហាញតែសំណើផ្អាកដែលអ្នកគ្រប់គ្រងបានអនុម័តប៉ុណ្ណោះ។ សំណើដែលត្រូវបានបដិសេធមិនត្រូវបានបង្ហាញទេ។',
    'No requests waiting for approval.': 'គ្មានសំណើកំពុងរង់ចាំការអនុម័តទេ។', 'No approved requests yet. Requests appear here once an Admin approves them.': 'មិនទាន់មានសំណើដែលបានអនុម័តទេ។ សំណើនឹងបង្ហាញនៅទីនេះនៅពេលអ្នកគ្រប់គ្រងអនុម័ត។',
    'Every freeze request needs Admin approval before it is listed below.': 'រាល់សំណើផ្អាកត្រូវការការអនុម័តពីអ្នកគ្រប់គ្រង មុននឹងត្រូវបានបង្ហាញខាងក្រោម។',
    'Member Request': 'សំណើសមាជិក', 'Club gate': 'ច្រកក្លឹប', 'Plan rule': 'ច្បាប់គម្រោង', 'Membership expired': 'សមាជិកភាពផុតកំណត់', 'Membership is frozen': 'សមាជិកភាពត្រូវបានផ្អាក', 'Unknown': 'មិនស្គាល់', 'Showing': 'កំពុងបង្ហាញ', 'All reasons': 'មូលហេតុទាំងអស់', 'All events': 'ព្រឹត្តិការណ៍ទាំងអស់',
    'Rows per page': 'ចំនួនជួរក្នុងមួយទំព័រ', 'First page': 'ទំព័រដំបូង', 'Previous page': 'ទំព័រមុន', 'Next page': 'ទំព័របន្ទាប់', 'Last page': 'ទំព័រចុងក្រោយ',
    'Member report': 'របាយការណ៍សមាជិក', 'Membership status, plan mix and upcoming renewals across the club.': 'ស្ថានភាពសមាជិកភាព ការបែងចែកគម្រោង និងការបន្តដែលជិតមកដល់ទូទាំងក្លឹប។', 'Total members': 'សមាជិកសរុប', 'Members by plan': 'សមាជិកតាមគម្រោង', 'By status': 'តាមស្ថានភាព', 'Inside the club now': 'កំពុងនៅក្នុងក្លឹប', 'Renewals due': 'ការបន្តដែលត្រូវដល់', 'Primary memberships expiring in the next 6 months': 'សមាជិកភាពចម្បងដែលផុតកំណត់ក្នុង ៦ ខែខាងមុខ', 'Expiring soon': 'ជិតផុតកំណត់', 'Active memberships ending within 30 days.': 'សមាជិកភាពសកម្មដែលបញ្ចប់ក្នុងរយៈពេល ៣០ ថ្ងៃ។', 'Days left': 'ថ្ងៃដែលនៅសល់', 'Income': 'ចំណូល',
    'Search request, member, reason or approver': 'ស្វែងរកសំណើ សមាជិក មូលហេតុ ឬអ្នកអនុម័ត', 'Search approved requests': 'ស្វែងរកសំណើដែលបានអនុម័ត', 'No approved requests match your search.': 'គ្មានសំណើដែលបានអនុម័តត្រូវនឹងការស្វែងរករបស់អ្នកទេ។',
    'Primary branch': 'សាខាចម្បង', 'Set as primary branch': 'កំណត់ជាសាខាចម្បង', 'Branch': 'សាខា', 'OPEN': 'បើក', 'CLOSED': 'បិទ', 'Delete branch': 'លុបសាខា', 'The primary branch can’t be deleted. Set another branch as primary first.': 'សាខាចម្បងមិនអាចលុបបានទេ។ សូមកំណត់សាខាផ្សេងជាសាខាចម្បងជាមុនសិន។',
    'Unlimited capacity': 'សមត្ថភាពគ្មានដែនកំណត់', 'Steam room': 'បន្ទប់ស្ទីម', 'Gym': 'កីឡដ្ឋាន',
    'Join date': 'កាលបរិច្ឆេទចូលរួម',
    'Admin overrides': 'ការគ្រប់គ្រងរបស់អ្នកគ្រប់គ្រង', 'Extend / modify expiry date': 'បន្ត / កែកាលបរិច្ឆេទផុតកំណត់', 'Suspend account': 'ផ្អាកគណនី', 'Reinstate account': 'ស្ដារគណនីឡើងវិញ', 'Subscription & payments': 'ការជាវ និងការទូទាត់', 'Recent activity': 'សកម្មភាពថ្មីៗ', 'Open full profile': 'បើកប្រវត្តិរូបពេញលេញ', 'Save expiry': 'រក្សាទុកកាលបរិច្ឆេទ', 'New expiry date': 'កាលបរិច្ឆេទផុតកំណត់ថ្មី', 'Suspended': 'បានផ្អាក', 'SUSPENDED': 'បានផ្អាក', 'Overview': 'ទិដ្ឋភាពទូទៅ', 'Bookings': 'ការកក់', 'Expiring soon': 'ជិតផុតកំណត់', 'Frozen': 'បានបង្កក', 'Manage': 'គ្រប់គ្រង', 'Search members...': 'ស្វែងរកសមាជិក...', 'All statuses': 'ស្ថានភាពទាំងអស់', 'Start': 'ចាប់ផ្តើម', 'End': 'បញ្ចប់', 'Invoices & receipts': 'វិក្កយបត្រ និងបង្កាន់ដៃ', 'Invoice': 'វិក្កយបត្រ', 'Description': 'ការពិពណ៌នា', 'Refund': 'សងប្រាក់វិញ', 'Void': 'លុបចោល', 'Paid': 'បានបង់', 'Refunded': 'បានសងវិញ', 'Confirm?': 'បញ្ជាក់?', 'New membership': 'សមាជិកភាពថ្មី', 'Today': 'ថ្ងៃនេះ', 'This week': 'សប្តាហ៍នេះ', 'This month': 'ខែនេះ', 'Custom': 'កំណត់ដោយខ្លួនឯង', 'Net income': 'ចំណូលសុទ្ធ', 'Cash': 'សាច់ប្រាក់', 'Refunds & voids': 'ការសងប្រាក់ និងលុបចោល', 'Income by payment method': 'ចំណូលតាមវិធីបង់ប្រាក់', 'Income by plan': 'ចំណូលតាមគម្រោង', 'Latest receipts': 'បង្កាន់ដៃចុងក្រោយ', 'New members': 'សមាជិកថ្មី', 'Check-ins': 'ចូលក្លឹប', 'Renewals': 'ការបន្តសមាជិកភាព', 'Back': 'ត្រឡប់ក្រោយ', 'Search': 'ស្វែងរក', 'Add': 'បន្ថែម', 'Remove': 'ដកចេញ', 'Submit': 'ដាក់ស្នើ', 'Approve': 'អនុម័ត', 'Reject': 'បដិសេធ',
    'Name': 'ឈ្មោះ', 'Role': 'តួនាទី', 'Notes': 'កំណត់ចំណាំ', 'Open': 'បើក', 'All': 'ទាំងអស់', 'Yes': 'បាទ/ចាស', 'No': 'ទេ', 'Main navigation': 'ម៉ឺនុយមេ', 'Sections': 'ផ្នែក', 'Toggle sidebar': 'បិទ/បើកម៉ឺនុយចំហៀង', 'Account menu': 'ម៉ឺនុយគណនី'
  };
  const MON = { Jan: 'មករា', Feb: 'កុម្ភៈ', Mar: 'មីនា', Apr: 'មេសា', May: 'ឧសភា', Jun: 'មិថុនា', Jul: 'កក្កដា', Aug: 'សីហា', Sep: 'កញ្ញា', Sept: 'កញ្ញា', Oct: 'តុលា', Nov: 'វិច្ឆិកា', Dec: 'ធ្នូ' };
  const monRe = /\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec) (\d{4})\b/g;
  const GREET = { morning: 'អរុណសួស្តី', afternoon: 'ទិវាសួស្តី', evening: 'សាយ័ណ្ហសួស្តី' };
  const P = [
    [/^Good (morning|afternoon|evening), (.+)$/, (m, a, n) => GREET[a] + ', ' + n],
    [/^(\d+) inside now$/, (m, n) => n + ' នាក់កំពុងនៅក្នុងក្លឹប'], [/^(\d+) check-ins today$/, (m, n) => 'ចូលថ្ងៃនេះ ' + n + ' ដង'],
    [/^(\d+) receipts?$/, (m, n) => n + ' បង្កាន់ដៃ'], [/^previous (.+)$/, (m, v) => 'ខែមុន ' + v], [/^prev\. (.+)$/, (m, v) => 'ខែមុន ' + v],
    [/^(\d+) opportunit(?:y|ies)$/, (m, n) => n + ' ឱកាស'], [/^\((\d+) quota\)$/, (m, n) => '(' + n + ' កូតា)'], [/^ends (.+)$/, (m, d) => 'ផុតកំណត់ ' + d], [/^expires (.+)$/, (m, d) => 'ផុតកំណត់ ' + d],
    [/^(\d+) days?$/, (m, n) => n + ' ថ្ងៃ'], [/^(\d+) members?$/, (m, n) => n + ' សមាជិក'], [/^(\d+) promos?$/, (m, n) => n + ' ប្រូម៉ូសិន'], [/^(\d+) pending$/, (m, n) => n + ' កំពុងរង់ចាំ'],
    [/^Replaces (.+)$/, (m, n) => 'ជំនួស ' + n], [/^Coach (.+)$/, (m, n) => 'គ្រូបង្វឹក ' + n],
    [/^(\d+) min$/, (m, n) => n + ' នាទី'],
    [/^Now viewing as (.+)\.$/, (m, r) => 'កំពុងមើលជា ' + T(r) + '។'],
    [/^Up to (\d+) dependents$/, (m, n) => 'អ្នកអាស្រ័យរហូតដល់ ' + n + ' នាក់'], [/^(\d+)\/(\d+) dependents$/, (m, a, b) => a + '/' + b + ' អ្នកអាស្រ័យ'], [/^(\d+) dependents$/, (m, n) => n + ' អ្នកអាស្រ័យ'],
    [/^\$([\d,.]+) \/ year$/, (m, v) => '$' + v + ' / ឆ្នាំ'], [/^\$([\d,.]+) \/ month$/, (m, v) => '$' + v + ' / ខែ'], [/^or \$([\d,.]+) \/ year$/, (m, v) => 'ឬ $' + v + ' / ឆ្នាំ'], [/^\$([\d,.]+) collected$/, (m, v) => '$' + v + ' បានប្រមូល'],
    [/^Club Access Card × (\d+) \(\$(\d+) each\)$/, (m, n, v) => 'កាតចូលក្លឹប × ' + n + ' ($' + v + ' ក្នុងមួយ)'],
    [/^(Silver|Gold Family|Platinum|Gold) (Monthly|Yearly)$/, (m, p, t) => T(p) + ' ' + T(t)], [/^(Silver|Gold Family|Platinum|Gold) (monthly|yearly) plan$/, (m, p, t) => 'គម្រោង' + T(p) + T(t === 'yearly' ? 'Yearly' : 'Monthly')],
    [/^Welcome, (.+)!$/, (m, n) => 'សូមស្វាគមន៍, ' + n + '!'], [/^Goodbye, (.+)$/, (m, n) => 'លាហើយ, ' + n],
    [/^(Inside|Outside|Expired|Frozen|Silver plan): (.+)$/, (m, l, n) => T(l) + ': ' + n], 
    [/^(\d+) members currently in the club$/, (m, n) => n + ' នាក់កំពុងនៅក្នុងក្លឹប'], [/^(\d+) sample records — open a profile to edit, manage family or freeze\.$/, (m, n) => n + ' កំណត់ត្រាគំរូ — បើកប្រវត្តិរូបដើម្បីកែ គ្រប់គ្រងគ្រួសារ ឬផ្អាក។'],
    [/^FULL • (\d+)\/(\d+)$/, (m, a, b) => 'ពេញ • ' + a + '/' + b], [/^(\d+)\/(\d+) booked$/, (m, a, b) => 'បានកក់ ' + a + '/' + b], [/^(\d+) booked$/, (m, n) => 'បានកក់ ' + n],
    [/^(\d+) branch(?:es)?$/, (m, n) => n + ' សាខា'], [/^(\d+) capacity available$/, (m, n) => 'សមត្ថភាពសរុប ' + n], [/^Unlimited capacity(?: \+ (\d+))? available$/, (m, n) => 'សមត្ថភាពគ្មានដែនកំណត់' + (n ? ' + ' + n : '') + ' ដែលអាចប្រើបាន'], [/^Max (\d+)$/, (m, n) => 'អតិបរមា ' + n],
    [/^(\d+) plans · prices, freeze limits and family quota apply everywhere straight away\.$/, (m, n) => n + ' គម្រោង · តម្លៃ ដែនកំណត់ផ្អាក និងកូតាគ្រួសារអនុវត្តគ្រប់ទីកន្លែងភ្លាមៗ។'],
    [/^(Quota|Limited) \((.+)\)$/, (m, a, b) => T(a) + ' (' + b + ')'], [/^Cannot delete: (\d+) member\(s\) are on this plan$/, (m, n) => 'មិនអាចលុបបានទេ៖ មាន ' + n + ' សមាជិកកំពុងប្រើគម្រោងនេះ'],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec): (.+)$/, (m, a, v) => MON[a] + ': ' + v], [/^(Cash|KHQR|Card): (.+)$/, (m, a, v) => T(a) + ': ' + v],
    [/^Edit (.+)$/, (m, n) => 'កែ ' + n], [/^Delete (.+)$/, (m, n) => 'លុប ' + n], [/^Approve freeze (.+)$/, (m, n) => 'អនុម័តការផ្អាក ' + n], [/^Reject freeze (.+)$/, (m, n) => 'បដិសេធការផ្អាក ' + n],
    [/^Receipts & income is restricted for (.+) — redirected to Dashboard\.$/, (m, r) => 'បង្កាន់ដៃ និងចំណូលត្រូវបានដាក់កម្រិតសម្រាប់ ' + T(r) + ' — បានបញ្ជូនទៅផ្ទាំងគ្រប់គ្រង។'],
    [/^(.+) (access|limit|period|label|active|usage)$/, (m, a, k) => T(a) + ' ' + ({ access: 'សិទ្ធិ', limit: 'កម្រិត', period: 'រយៈពេល', label: 'ស្លាក', active: 'សកម្ម', usage: 'ការប្រើប្រាស់' })[k]],
    [/^Mark (.+) (present|no-show)$/, (m, n, k) => 'កត់ ' + n + (k === 'present' ? ' វត្តមាន' : ' អវត្តមាន')], [/^Remove booking for (.+)$/, (m, n) => 'លុបការកក់របស់ ' + n],
    [/^(\d+) spots? left$/, (m, n) => 'នៅសល់ ' + n + ' កន្លែង'], [/^(\d+) \/ (\d+) booked$/, (m, a, b) => 'បានកក់ ' + a + ' / ' + b], [/^(.+) holds up to (\d+)$/, (m, r, n) => T(r) + ' ផ្ទុកបានរហូតដល់ ' + n], [/^(\d+) plans in the system · pick one or more, or keep All plans\.$/, (m, n) => n + ' គម្រោងក្នុងប្រព័ន្ធ · ជ្រើសរើសមួយ ឬច្រើន ឬទុក គ្រប់គម្រោង។'],
    [/^Gold Family allows up to (\d+) days per freeze\.$/, (m, n) => 'ហ្គោល្ដគ្រួសារអនុញ្ញាតរហូតដល់ ' + n + ' ថ្ងៃក្នុងមួយការផ្អាក។'],
    [/^(.+) plan doesn\u2019t include (.+)$/, (m, a, b) => 'គម្រោង' + T(a) + 'មិនរួមបញ្ចូល ' + T(b)], [/^Plan limit reached for (.+)$/, (m, b) => 'ដល់កម្រិតកំណត់នៃគម្រោងសម្រាប់ ' + T(b)],
    [/^Page (\d+) of (\d+)$/, (m, a, b) => 'ទំព័រ ' + a + ' នៃ ' + b], [/^Showing (\d+)\u2013(\d+) of (\d+) (.+)\(s\)\.$/, (m, a, b, n) => 'កំពុងបង្ហាញ ' + a + '\u2013' + b + ' នៃ ' + n], [/^No (?:session|user|promo code|event|request|row|record)s\.$/, () => 'គ្មានទិន្នន័យ។'],
    [/^(\d+) day$/, (m, n) => n + ' ថ្ងៃ'], [/^since (.+) \((.+)\)$/, (m, a, b) => 'ចាប់ពី ' + a + ' (' + T(b) + ')'], [/^(\d+) min$/, (m, n) => n + ' នាទី'], [/^(\d+)h (\d+)m$/, (m, h, n) => h + ' ម៉ោង ' + n + ' នាទី'], [/^(\d+)m$/, (m, n) => n + ' នាទី'], [/^(\d+)h$/, (m, h) => h + ' ម៉ោង'],
    [/^· (.+)$/, (m, x) => '· ' + T(x)], [/^(\d+) days from (.+) \((.+) limit (\d+)d\)$/, (m, n, d, p, l) => n + ' ថ្ងៃ ចាប់ពី ' + d + ' (កម្រិត' + T(p) + ' ' + l + 'ថ្ងៃ)'], [/^\(Unlimited \/ (.+)\)$/, (m, x) => '(គ្មានដែនកំណត់ / ' + x + ')']
  ];
  ['Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'].forEach(k => { D[k] = 'ខែ' + MON[k]; });
  const monNoYr = /\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)\b(?! ?\d)/g;
  const dateFix = s => s.replace(monRe, (m, d, mo, y) => d + ' ខែ' + MON[mo] + ' ' + y).replace(monNoYr, (m, d, mo) => d + ' ខែ' + MON[mo]);
  function T(s) {
    const k = s.trim(); if (!k) return s;
    let r = D[k];
    if (!r) for (const [re, fn] of P) { const m = k.match(re); if (m) { r = fn.apply(null, m); break; } }
    if (!r && k.includes(' · ')) { const parts = k.split(' · ').map(x => T(x)); if (parts.some((x, i) => x !== k.split(' · ')[i])) r = parts.join(' · '); }
    if (!r && k.includes(' — ')) { const parts = k.split(' — ').map(x => T(x)); if (parts.some((x, i) => x !== k.split(' — ')[i])) r = parts.join(' — '); }
    r = dateFix(r || k);
    return r === k ? s : s.replace(k, r);
  }
  let lang = 'en', obs = null;
  const ATTR = ['placeholder', 'title', 'aria-label'], SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1 };
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { const v = root.nodeValue; if (v && v.trim() && !SKIP[root.parentNode && root.parentNode.nodeName] && !(root.parentNode && root.parentNode.closest && root.parentNode.closest('[translate="no"]'))) { const t = T(v); if (t !== v) root.nodeValue = t; } return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    const els = [root, ...root.querySelectorAll('[placeholder],[title],[aria-label]')];
    els.forEach(e => ATTR.forEach(a => { const v = e.getAttribute && e.getAttribute(a); if (v) { const t = T(v); if (t !== v) e.setAttribute(a, t); } }));
    const w = document.createTreeWalker(root, 4); let n; const nodes = [];
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(x => { if (!SKIP[x.parentNode.nodeName] && !(x.parentNode.closest && x.parentNode.closest('[translate="no"]'))) { const v = x.nodeValue; if (v.trim()) { const t = T(v); if (t !== v) x.nodeValue = t; } } });
  }
  function start() {
    if (obs || !document.body) return;
    obs = new MutationObserver(ms => { if (lang !== 'km') return; ms.forEach(m => m.addedNodes.forEach(walk)); });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  window.I18N = {
    pat(list) { P.unshift(...list); },
    add(o) { Object.keys(o).forEach(k => { if (!(k in D)) D[k] = o[k]; }); },
    t: T,
    set(l) { lang = l === 'km' ? 'km' : 'en'; start(); if (lang === 'km') walk(document.body); }
  };
})();

/* Settings page (Profile, Account, Notifications, Appearance) */
I18N.add({
  'Profile': 'ប្រវត្តិរូប', 'Account': 'គណនី', 'Appearance': 'រូបរាង', 'Settings sections': 'ផ្នែកការកំណត់',
  'How you appear to the rest of the team.': 'របៀបដែលអ្នកបង្ហាញដល់ក្រុមការងារផ្សេងទៀត។',
  'Upload a photo': 'ផ្ទុកឡើងរូបថត',
  'Drag & drop an image here, or browse. JPG, PNG or WebP, up to 5 MB. Cropped to a square.': 'អូស និងទម្លាក់រូបភាពនៅទីនេះ ឬរកមើល។ JPG, PNG ឬ WebP ដល់ទៅ 5 MB។ កាត់ជាការ៉េ។',
  'Browse files': 'រកមើលឯកសារ', 'Full name': 'ឈ្មោះពេញ',
  'Names are changed by an Admin so classes and records stay linked.': 'ឈ្មោះត្រូវបានកែប្រែដោយអ្នកគ្រប់គ្រង ដើម្បីឱ្យថ្នាក់ និងកំណត់ត្រានៅតែភ្ជាប់គ្នា។',
  'Save profile': 'រក្សាទុកប្រវត្តិរូប',
  'Sign-in details and security.': 'ព័ត៌មានចូលប្រើ និងសុវត្ថិភាព។',
  'Username': 'ឈ្មោះអ្នកប្រើ', 'Used to sign in': 'ប្រើសម្រាប់ចូលប្រើ',
  'Change password': 'ប្តូរពាក្យសម្ងាត់', 'Current password': 'ពាក្យសម្ងាត់បច្ចុប្បន្ន', 'New password': 'ពាក្យសម្ងាត់ថ្មី',
  'Confirm new password': 'បញ្ជាក់ពាក្យសម្ងាត់ថ្មី', 'Update password': 'ធ្វើបច្ចុប្បន្នភាពពាក្យសម្ងាត់',
  'Session & demo data': 'សម័យ និងទិន្នន័យសាកល្បង', 'Sign out': 'ចាកចេញ',
  'End this session on this browser': 'បញ្ចប់សម័យនេះលើកម្មវិធីរុករកនេះ',
  'Live demo feed': 'ការផ្សាយបន្តផ្ទាល់សាកល្បង', 'Simulated card taps while you work': 'ការស្កេនកាតក្លែងធ្វើ ពេលអ្នកកំពុងធ្វើការ',
  'Reset demo data': 'កំណត់ទិន្នន័យសាកល្បងឡើងវិញ',
  'Return members, receipts and classes to the sample data': 'ប្តូរសមាជិក បង្កាន់ដៃ និងថ្នាក់ត្រឡប់ទៅទិន្នន័យគំរូ',
  'Choose which pop-up alerts you see on this browser. The bell keeps a full list for your role either way.': 'ជ្រើសរើសការជូនដំណឹងលេចឡើងដែលអ្នកចង់ឃើញលើកម្មវិធីរុករកនេះ។ ជួងនៅតែរក្សាបញ្ជីពេញលេញសម្រាប់តួនាទីរបស់អ្នក។',
  'Pop-up alerts': 'ការជូនដំណឹងលេចឡើង', 'Show a message in the corner when something happens': 'បង្ហាញសារនៅជ្រុងអេក្រង់ពេលមានអ្វីកើតឡើង',
  'Requests waiting for a decision': 'សំណើកំពុងរង់ចាំការសម្រេច',
  'Make the app look the way you like. Saved in this browser.': 'ធ្វើឱ្យកម្មវិធីមើលទៅដូចដែលអ្នកចូលចិត្ត។ រក្សាទុកក្នុងកម្មវិធីរុករកនេះ។',
  'Choose how the app looks. System follows your device.': 'ជ្រើសរើសរូបរាងកម្មវិធី។ ប្រព័ន្ធដើរតាមឧបករណ៍របស់អ្នក។',
  'Bright and clean': 'ភ្លឺ និងស្អាត', 'Easy on the eyes': 'ស្រួលមើល', 'Match my device': 'ដូចឧបករណ៍របស់ខ្ញុំ',
  'Buttons, links and highlights. Now:': 'ប៊ូតុង តំណ និងចំណុចសំខាន់។ ឥឡូវ៖',
  'Default': 'លំនាំដើម', 'Primary action': 'សកម្មភាពចម្បង', 'Secondary': 'បន្ទាប់បន្សំ', 'Link': 'តំណ',
  'Khmer translates the interface labels across every page. Names and notes you type stay as entered.': 'ភាសាខ្មែរបកប្រែស្លាកចំណុចប្រទាក់ទាំងអស់។ ឈ្មោះ និងកំណត់ចំណាំដែលអ្នកវាយនៅដដែល។',
  'Khmer translates the interface labels. Names and notes you type stay as entered.': 'ភាសាខ្មែរបកប្រែស្លាកចំណុចប្រទាក់។ ឈ្មោះ និងកំណត់ចំណាំដែលអ្នកវាយនៅដដែល។',
  'Interface in Khmer': 'ចំណុចប្រទាក់ជាភាសាខ្មែរ', 'Layout': 'ប្លង់', 'Compact sidebar': 'របារចំហៀងបង្រួម',
  'Show only icons in the sidebar to leave more room for content': 'បង្ហាញតែរូបតំណាងក្នុងរបារចំហៀង ដើម្បីទុកទំហំច្រើនសម្រាប់មាតិកា',
  'Blue': 'ខៀវ', 'Indigo': 'ខៀវចាស់', 'Violet': 'ស្វាយ', 'Rose': 'ផ្កាឈូក', 'Orange': 'ទឹកក្រូច', 'Green': 'បៃតង', 'Teal': 'ខៀវបៃតង',
  'Custom': 'ផ្ទាល់ខ្លួន', 'Custom accent color': 'ពណ៌សង្កត់ធ្ងន់ផ្ទាល់ខ្លួន', 'Preview': 'មើលជាមុន'
});
I18N.add({
  'Manage your profile, account, notifications and appearance.': 'គ្រប់គ្រងប្រវត្តិរូប គណនី ការជូនដំណឹង និងរូបរាងរបស់អ្នក។',
  'All branches': 'គ្រប់សាខា', 'Back': 'ត្រឡប់ក្រោយ'
});
I18N.add({ 'View invoice': 'មើលវិក្កយបត្រ', 'Refund': 'សងប្រាក់វិញ', 'Void': 'បោះបង់', 'Confirm refund': 'បញ្ជាក់ការសងប្រាក់', 'Confirm void': 'បញ្ជាក់ការបោះបង់' });
I18N.add({ 'Pick an available coach to take over this session.': 'ជ្រើសរើសគ្រូបង្វឹកដែលទំនេរ ដើម្បីជំនួសវគ្គនេះ។', 'Current coach': 'គ្រូបង្វឹកបច្ចុប្បន្ន', 'Search coach': 'ស្វែងរកគ្រូបង្វឹក', 'No coach found': 'រកមិនឃើញគ្រូបង្វឹក', 'Try another search or clear the filter.': 'សាកល្បងស្វែងរកផ្សេង ឬសម្អាតតម្រង។', 'Booked members keep their bookings.': 'សមាជិកដែលបានកក់ រក្សាការកក់របស់ពួកគេ។', 'takes over.': 'ជំនួស។', 'Assign coach': 'កំណត់គ្រូបង្វឹក', 'Available': 'ទំនេរ' });
I18N.add({ 'Substitute coach assigned': 'បានកំណត់គ្រូបង្វឹកជំនួស' });
I18N.add({ 'Cancelling marks the session CANCELLED and sends an alert to the coach and Front Desk. Members are not notified automatically.': 'ការលុបចោលនឹងកំណត់វគ្គនេះថា ត្រូវបានលុបចោល ហើយផ្ញើការជូនដំណឹងទៅគ្រូបង្វឹក និងអ្នកទទួលភ្ញៀវ។ សមាជិកមិនត្រូវបានជូនដំណឹងដោយស្វ័យប្រវត្តិទេ។', 'Coach + Front Desk': 'គ្រូបង្វឹក + អ្នកទទួលភ្ញៀវ', 'alert recipients': 'អ្នកទទួលការជូនដំណឹង', 'Reason (included in the alert)': 'មូលហេតុ (រួមបញ្ចូលក្នុងការជូនដំណឹង)' });
I18N.add({ 'Time in class': 'ម៉ោងក្នុងថ្នាក់', 'Not checked in': 'មិនទាន់ចូល', 'now': 'ឥឡូវ' });
I18N.add({ 'in class now': 'កំពុងរៀនឥឡូវ' });
I18N.add({ 'Attended': 'បានចូលរៀន', 'Click a day to mark it: present, then no-show, then clear. Days that have not started are locked.': 'ចុចលើថ្ងៃដើម្បីកត់ត្រា៖ មានវត្តមាន បន្ទាប់មកអវត្តមាន រួចសម្អាត។ ថ្ងៃដែលមិនទាន់ចាប់ផ្តើមត្រូវបានចាក់សោ។', 'Not booked': 'មិនបានកក់', 'Not marked': 'មិនទាន់កត់ត្រា' });
I18N.add({ 'Member ID': 'លេខសម្គាល់សមាជិក', 'Remark': 'កំណត់សម្គាល់', 'Add a remark': 'បន្ថែមកំណត់សម្គាល់' });
I18N.add({ 'Search member, phone, remark': 'ស្វែងរកសមាជិក ទូរសព្ទ កំណត់សម្គាល់', 'Search roster': 'ស្វែងរកក្នុងបញ្ជីឈ្មោះ' });
I18N.add({ 'View attendance list (start to end date)': 'មើលបញ្ជីវត្តមាន (ថ្ងៃចាប់ផ្តើមដល់ថ្ងៃបញ្ចប់)', 'Attendance': 'វត្តមាន', 'Attended': 'បានចូលរៀន', 'Course days': 'ថ្ងៃសិក្សា', 'Present marks': 'ការកត់ត្រាវត្តមាន', 'Attendance rate': 'អត្រាវត្តមាន', 'Open roster': 'បើកបញ្ជីឈ្មោះ', 'Search member, phone': 'ស្វែងរកសមាជិក ទូរសព្ទ', 'Click a day to mark it: present, then no-show, then clear. Days that have not started are locked. Hover a day for the check-in time.': 'ចុចលើថ្ងៃដើម្បីកត់ត្រា៖ មានវត្តមាន បន្ទាប់មកអវត្តមាន រួចសម្អាត។ ថ្ងៃដែលមិនទាន់ចាប់ផ្តើមត្រូវបានចាក់សោ។ ដាក់ទស្សន៍ទ្រនិចលើថ្ងៃដើម្បីមើលម៉ោងចូល។' });

I18N.add({ 'IN PROGRESS': 'កំពុងបង្រៀន' });

I18N.add({ 'Edit class': 'កែប្រែថ្នាក់', 'Save changes': 'រក្សាទុកការផ្លាស់ប្តូរ', 'Date': 'កាលបរិច្ឆេទ', 'Class updated': 'ថ្នាក់ត្រូវបានកែប្រែ', 'Click to edit this class': 'ចុចដើម្បីកែប្រែថ្នាក់នេះ', 'A class stays in its branch.': 'ថ្នាក់នៅក្នុងសាខាដដែល។', 'Only upcoming or in-progress classes can be edited.': 'អាចកែប្រែបានតែថ្នាក់ដែលនឹងមកដល់ ឬកំពុងបង្រៀនប៉ុណ្ណោះ។', 'Change the schedule, room, coach or capacity. Booked members keep their bookings. Conflicts are checked automatically.': 'ប្តូរកាលវិភាគ បន្ទប់ គ្រូបង្វឹក ឬសមត្ថភាព។ សមាជិកដែលបានកក់រក្សាការកក់។ ការប៉ះទង្គិចត្រូវបានពិនិត្យដោយស្វ័យប្រវត្តិ។', 'Notifications sent automatically on Save': 'ការជូនដំណឹងត្រូវបានផ្ញើដោយស្វ័យប្រវត្តិពេលរក្សាទុក', 'Told what changed. Booked members keep their bookings.': 'បានប្រាប់អំពីអ្វីដែលផ្លាស់ប្តូរ។ សមាជិកដែលបានកក់រក្សាការកក់។' });

I18N.add({ 'Export to Excel': 'នាំចេញជា Excel' });
I18N.add({
  'Checkout discounts': 'ការបញ្ចុះតម្លៃពេលទូទាត់',
  'Add discount': 'បន្ថែមការបញ្ចុះតម្លៃ',
  'Add checkout discount': 'បន្ថែមការបញ្ចុះតម្លៃពេលទូទាត់',
  'Edit checkout discount': 'កែការបញ្ចុះតម្លៃពេលទូទាត់',
  'Save discount': 'រក្សាទុកការបញ្ចុះតម្លៃ',
  'Save cap': 'រក្សាទុកកំណត់',
  'Remove discount': 'លុបការបញ្ចុះតម្លៃ',
  'Remove checkout discount?': 'លុបការបញ្ចុះតម្លៃពេលទូទាត់?',
  'Front Desk discount cap': 'កម្រិតបញ្ចុះតម្លៃរបស់អ្នកទទួលភ្ញៀវ',
  'No checkout discounts yet.': 'មិនទាន់មានការបញ្ចុះតម្លៃពេលទូទាត់ទេ។',
  'Appears in the checkout discount list. Applied after any plan promo.': 'បង្ហាញក្នុងបញ្ជីបញ្ចុះតម្លៃពេលទូទាត់ ហើយអនុវត្តបន្ទាប់ពីប្រូម៉ូសិនគម្រោង។',
  'Highest checkout discount Front Desk may give, as a % of the plan price. Admin can override.': 'ការបញ្ចុះតម្លៃខ្ពស់បំផុតដែលអ្នកទទួលភ្ញៀវអាចផ្តល់ជា % នៃតម្លៃគម្រោង។ អ្នកគ្រប់គ្រងអាចដំឡើងបាន។',
  'Name is required.': 'ត្រូវការឈ្មោះ។'
});
I18N.add({
  'Checkout discount': 'ការបញ្ចុះតម្លៃពេលទូទាត់',
  'No expiry': 'គ្មានថ្ងៃផុតកំណត់',
  'Search promo code or discount': 'ស្វែងរកកូដប្រូម៉ូសិន ឬការបញ្ចុះតម្លៃ',
  'Front Desk can apply active promo codes and checkout discounts but cannot create or edit them.': 'អ្នកទទួលភ្ញៀវអាចប្រើកូដប្រូម៉ូសិន និងការបញ្ចុះតម្លៃដែលកំពុងដំណើរការ ប៉ុន្តែមិនអាចបង្កើត ឬកែបានទេ។'
});
I18N.add({
  'Corporate partner': 'ក្រុមហ៊ុនដៃគូ',
  'Student / Senior': 'និស្សិត / មនុស្សចាស់',
  'Referral': 'ការណែនាំ',
  'Bank / KHQR partner': 'ធនាគារ / ដៃគូ KHQR',
  'Other': 'ផ្សេងៗ',
  'Category': 'ប្រភេទ',
  'Eligibility': 'លក្ខខណ្ឌសិទ្ធិ',
  'Any method': 'គ្រប់វិធីសាស្ត្រ',
  'KHQR only': 'KHQR តែប៉ុណ្ណោះ',
  'Card only': 'កាតតែប៉ុណ្ណោះ',
  'Cash only': 'សាច់ប្រាក់តែប៉ុណ្ណោះ',
  'Pick one or more plans, or keep All plans.': 'ជ្រើសរើសគម្រោងមួយ ឬច្រើន ឬទុក "គ្រប់គម្រោង"។',
  'For bank or KHQR partner offers, limit the discount to that payment method.': 'សម្រាប់ការផ្តល់ជូនរបស់ធនាគារ ឬដៃគូ KHQR សូមកំណត់ការបញ្ចុះតម្លៃតាមវិធីបង់ប្រាក់នោះ។'
});
I18N.add({
  'Billing cycle': 'វដ្តបង់ប្រាក់',
  'Any billing cycle': 'គ្រប់វដ្តបង់ប្រាក់',
  'Monthly only': 'ប្រចាំខែតែប៉ុណ្ណោះ',
  'Yearly (annual) only': 'ប្រចាំឆ្នាំតែប៉ុណ្ណោះ',
  'For example, 15\u201320% off for annual payments.': 'ឧទាហរណ៍ បញ្ចុះតម្លៃ ១៥\u2013២០% សម្រាប់ការបង់ប្រចាំឆ្នាំ។'
});
I18N.add({ 'Promo Code': 'កូដប្រូម៉ូសិន', 'Discount type': 'ប្រភេទនៃការបញ្ចុះតម្លៃ', 'Add checkout discount': 'បន្ថែមការបញ្ចុះតម្លៃពេលទូទាត់' });
I18N.add({ 'New Promotion': 'ប្រូម៉ូសិនថ្មី', 'Edit promotion': 'កែប្រូម៉ូសិន' });

/* Classes page: schedule, create / edit class, roster, attendance, quick booking, substitute and cancel */
I18N.add({
  'Mon': 'ច័ន្ទ', 'Tue': 'អង្គារ', 'Wed': 'ពុធ', 'Thu': 'ព្រហស្បតិ៍', 'Fri': 'សុក្រ', 'Sat': 'សៅរ៍', 'Sun': 'អាទិត្យ',
  'SCHEDULED': 'បានកំណត់ពេល', 'CANCELLED_BY_CLUB': 'ក្លឹបបានលុបចោល', 'Scheduled': 'បានកំណត់ពេល', 'In progress': 'កំពុងដំណើរការ', 'Completed': 'បានបញ្ចប់', 'Cancelled by club': 'ក្លឹបបានលុបចោល',
  'No classes': 'គ្មានថ្នាក់', 'Cancel': 'បោះបង់', 'Notice': 'ដំណឹង', 'Dismiss': 'បិទ', 'Front Desk': 'បុគ្គលិកទទួលភ្ញៀវ',
  'Main Club - Phnom Penh': 'ក្លឹបមេ - ភ្នំពេញ', 'Branch Club - Battambang': 'ក្លឹបសាខា - បាត់ដំបង',
  'Class name': 'ឈ្មោះថ្នាក់', 'Assigned coach': 'គ្រូបង្វឹកដែលបានកំណត់', 'e.g. Morning HIIT, Pilates Core': 'ឧ. HIIT ពេលព្រឹក, Pilates Core',
  'Told what changed. Booked members keep their bookings.': 'ជូនដំណឹងអំពីអ្វីដែលបានផ្លាស់ប្តូរ។ សមាជិកដែលបានកក់រក្សាការកក់របស់ពួកគេ។',
  'Roster': 'បញ្ជីឈ្មោះ', 'Present': 'មានវត្តមាន', 'No-show': 'អវត្តមាន', 'Waitlist': 'បញ្ជីរង់ចាំ',
  'booked on any day': 'បានកក់ក្នុងថ្ងៃណាមួយ', 'across held days': 'ក្នុងគ្រប់ថ្ងៃដែលបានប្រារព្ធ', 'present of booked seats': 'វត្តមាននៃកៅអីដែលបានកក់', 'Search attendance list': 'ស្វែងរកបញ្ជីវត្តមាន',
  'Only ACTIVE members can be booked.': 'អាចកក់បានតែសមាជិកសកម្មប៉ុណ្ណោះ។', 'Confirm booking': 'បញ្ជាក់ការកក់',
  'Available only': 'តែអ្នកទំនេរ', 'Substitute coach': 'គ្រូបង្វឹកជំនួស', 'No active coaches': 'គ្មានគ្រូបង្វឹកសកម្ម', 'Repeat on': 'ធ្វើម្តងទៀតនៅ', 'Change the coach, room or time to continue.': 'ប្តូរគ្រូបង្វឹក បន្ទប់ ឬម៉ោង ដើម្បីបន្ត។',
  'No members match.': 'គ្មានសមាជិកត្រូវគ្នាទេ។', 'No sessions match this week and filter.': 'គ្មានវគ្គត្រូវគ្នាសប្តាហ៍នេះ និងតម្រងនេះទេ។', 'No sessions match this week and filters.': 'គ្មានវគ្គត្រូវគ្នាសប្តាហ៍នេះ និងតម្រងទាំងនេះទេ។',
  'Filter by status': 'ត្រងតាមស្ថានភាព',
  'Cancel this session?': 'បោះបង់វគ្គនេះមែនទេ?', 'booked members': 'សមាជិកបានកក់', 'on waitlist': 'ក្នុងបញ្ជីរង់ចាំ', 'Keep session': 'រក្សាវគ្គនេះ',
  'Instructor ill': 'គ្រូបង្វឹកឈឺ', 'Scheduling conflict': 'កាលវិភាគជាន់គ្នា', 'Weather': 'អាកាសធាតុ', 'Insufficient participants': 'អ្នកចូលរួមមិនគ្រប់គ្រាន់',
  '(optional \u2014 required for Other)': '(ស្រេចចិត្ត \u2014 ត្រូវការសម្រាប់ "ផ្សេងៗ")', 'e.g. Coach has a fever, back next week': 'ឧ. គ្រូបង្វឹកមានគ្រុនក្តៅ ត្រឡប់មកវិញសប្តាហ៍ក្រោយ',
  'Quick booking': 'កក់រហ័ស', 'Find the member you want to book (active members only).': 'ស្វែងរកសមាជិកដែលអ្នកចង់កក់ (សមាជិកសកម្មប៉ុណ្ណោះ)។', 'Session': 'វគ្គ', 'Bookings are confirmed instantly.': 'ការកក់ត្រូវបានបញ្ជាក់ភ្លាមៗ។',
  'Pick a session \u2014 tap Book to confirm.': 'ជ្រើសរើសវគ្គ \u2014 ចុច "កក់" ដើម្បីបញ្ជាក់។', 'Search member by name, ID, phone or card\u2026': 'ស្វែងរកសមាជិកតាមឈ្មោះ លេខសម្គាល់ ទូរស័ព្ទ ឬកាត\u2026'
});
I18N.pat([
  [/^max (\d+)$/, (m, n) => 'អតិបរមា ' + n],
  [/^(\d+) held so far$/, (m, n) => 'បានប្រារព្ធរួច ' + n],
  [/^Book: (.+)$/, (m, n) => 'កក់៖ ' + n],
  [/^Edit remark for (.+)$/, (m, n) => 'កែចំណាំរបស់ ' + n],
  [/^(\d+) bookings? made$/, (m, n) => 'បានកក់ ' + n],
  [/^No conflicts for (\d+) sessions?: coach and room are free\.$/, (m, n) => 'គ្មានការប៉ះទង្គិចសម្រាប់ ' + n + ' វគ្គ៖ គ្រូបង្វឹក និងបន្ទប់ទំនេរ។'],
  [/^is told about the (new|updated) class: (.+)$/, (m, k, r) => 'ត្រូវបានជូនដំណឹងអំពីថ្នាក់' + (k === 'new' ? 'ថ្មី' : 'ដែលបានកែ') + '៖ ' + r.replace(/\.$/, '').split(', ').map(x => I18N.t(x)).join(', ') + '។'],
  [/^Told the class is open for member bookings \((\d+) spots\)\.$/, (m, n) => 'ជូនដំណឹងថាថ្នាក់បើកសម្រាប់សមាជិកកក់ (' + n + ' កន្លែង)។'],
  [/^Cancelling changes the status from (.+) to (.+) and sends an alert to the coach and Front Desk\. Members are not notified automatically\.$/, (m, a, b) => 'ការបោះបង់នឹងប្តូរស្ថានភាពពី ' + I18N.t(a) + ' ទៅ ' + I18N.t(b) + ' ហើយផ្ញើការជូនដំណឹងទៅគ្រូបង្វឹក និងបុគ្គលិកទទួលភ្ញៀវ។ សមាជិកមិនត្រូវបានជូនដំណឹងដោយស្វ័យប្រវត្តិទេ។']
]);
I18N.add({ 'Low attendance': 'អ្នកចូលរួមតិច', 'Coach unavailable': 'គ្រូបង្វឹកមិនទំនេរ', 'Public holiday': 'ថ្ងៃឈប់សម្រាកសាធារណៈ', 'Court resurfacing': 'ការជួសជុលផ្ទៃទីលាន', 'You are working in this branch': 'អ្នកកំពុងធ្វើការនៅសាខានេះ' });
I18N.pat([
  [/^FULL \u2022 (\d+)\/(\d+) booked$/, (m, a, b) => 'ពេញ \u2022 បានកក់ ' + a + '/' + b],
  [/^Notifications, (\d+) unread$/, (m, n) => 'ការជូនដំណឹង មិនទាន់អាន ' + n]
]);
I18N.add({ 'Pick an active member to book into this session.': 'ជ្រើសរើសសមាជិកសកម្មដើម្បីកក់ចូលវគ្គនេះ។', 'This session is full \u2014 booking is blocked.': 'វគ្គនេះពេញហើយ \u2014 មិនអាចកក់បានទេ។', 'Booked': 'បានកក់', 'Gold Family & Platinum only.': 'សម្រាប់តែហ្គោល្ដគ្រួសារ និងផ្លាទីនប៉ុណ្ណោះ។' });
I18N.add({ 'Select one or more active members to book into this session.': 'ជ្រើសរើសសមាជិកសកម្មមួយ ឬច្រើន ដើម្បីកក់ចូលវគ្គនេះ។', 'Search member by name, ID or phone': 'ស្វែងរកសមាជិកតាមឈ្មោះ លេខសម្គាល់ ឬទូរស័ព្ទ', 'No member found': 'រកមិនឃើញសមាជិក', 'Try another search. Only active members who are not booked yet are listed.': 'សូមស្វែងរកផ្សេង។ បង្ហាញតែសមាជិកសកម្មដែលមិនទាន់បានកក់។', 'No spots left': 'គ្មានកន្លែងទំនេរ', 'No court access': 'គ្មានសិទ្ធិចូលទីលាន', 'Select at least one member.': 'សូមជ្រើសរើសសមាជិកយ៉ាងហោចណាស់ម្នាក់។' });
I18N.pat([
  [/^(\d+) selected \u00b7 (\d+) spots? left$/, (m, a, b) => 'បានជ្រើស ' + a + ' \u00b7 នៅសល់ ' + b + ' កន្លែង'],
  [/^(\d+) spots? left$/, (m, n) => 'នៅសល់ ' + n + ' កន្លែង'],
  [/^Book (\d+) members$/, (m, n) => 'កក់សមាជិក ' + n + ' នាក់'],
  [/^(.+) plan not eligible$/, (m, p) => 'គម្រោង' + I18N.t(p) + 'មិនមានសិទ្ធិ']
]);
I18N.add({ 'Select all on this page': 'ជ្រើសរើសទាំងអស់ក្នុងទំព័រនេះ', 'Clear selection': 'សម្អាតការជ្រើសរើស' });
I18N.pat([ [/^(\d+) selected$/, (m, n) => 'បានជ្រើស ' + n] ]);
I18N.add({ 'The selected classes are already cancelled or completed.': 'ថ្នាក់ដែលបានជ្រើសរើសត្រូវបានលុបចោល ឬបានបញ្ចប់រួចហើយ។', 'Keep classes': 'រក្សាថ្នាក់ទាំងនោះ', 'classes': 'ថ្នាក់', 'Cancelling changes each status to CANCELLED_BY_CLUB and sends an alert to the coach and Front Desk for every class. Members are not notified automatically.': 'ការបោះបង់នឹងប្តូរស្ថានភាពនីមួយៗទៅ CANCELLED_BY_CLUB ហើយផ្ញើការជូនដំណឹងទៅគ្រូបង្វឹក និងបុគ្គលិកទទួលភ្ញៀវសម្រាប់ថ្នាក់នីមួយៗ។ សមាជិកមិនត្រូវបានជូនដំណឹងដោយស្វ័យប្រវត្តិទេ។' });
I18N.pat([ [/^Cancel classes \((\d+)\)$/, (m, n) => 'បោះបង់ថ្នាក់ (' + n + ')'], [/^Cancel (\d+) class(?:es)?\?$/, (m, n) => 'បោះបង់ថ្នាក់ ' + n + '?'], [/^Cancel (\d+) class(?:es)?$/, (m, n) => 'បោះបង់ថ្នាក់ ' + n], [/^(\d+) class(?:es)? cancelled\.$/, (m, n) => 'បានបោះបង់ថ្នាក់ ' + n + '។'], [/^\+ (\d+) more$/, (m, n) => '+ ' + n + ' ទៀត'] ]);
I18N.add({ 'Club Branches & Rooms': 'ក្លឹប សាខា និងបន្ទប់', 'Club details, branches and the rooms in each branch.': 'ព័ត៌មានក្លឹប សាខា និងបន្ទប់នៅក្នុងសាខានីមួយៗ។', 'Staff accounts and what each role is allowed to do.': 'គណនីបុគ្គលិក និងអ្វីដែលតួនាទីនីមួយៗត្រូវបានអនុញ្ញាតឱ្យធ្វើ។' });
I18N.add({ 'Update this staff member\u2019s details, branch and role.': 'កែប្រែព័ត៌មាន សាខា និងតួនាទីរបស់បុគ្គលិក។' });
I18N.pat([ [/^Delete users \((\d+)\)$/, (m, n) => 'លុបអ្នកប្រើប្រាស់ (' + n + ')'] ]);
I18N.add({ 'You can\u2019t change your own role.': 'អ្នកមិនអាចប្តូរតួនាទីរបស់ខ្លួនឯងបានទេ។', 'All statuses': 'គ្រប់ស្ថានភាព', 'Disabled': 'បានបិទ' });
I18N.add({ 'Status': 'ស្ថានភាព', 'Active': 'សកម្ម', 'A disabled user can\u2019t sign in.': 'អ្នកប្រើប្រាស់ដែលត្រូវបានបិទមិនអាចចូលប្រើបានទេ។', 'You can\u2019t disable your own account.': 'អ្នកមិនអាចបិទគណនីរបស់ខ្លួនឯងបានទេ។' });
I18N.add({
  'Corporate Discount': 'ការបញ្ចុះតម្លៃក្រុមហ៊ុនដៃគូ',
  'Bank & Payment Partner Promo': 'ប្រូម៉ូសិនធនាគារ និងការទូទាត់',
  'Telecom & Loyalty Apps': 'ទូរស័ព្ទ និងកម្មវិធីសមាជិក',
  'Promo Code / Affiliate': 'កូដអ្នកផ្សព្វផ្សាយ (Influencer / KOL)',
  'Cross-Promotion / Neighbor Partner': 'ដៃគូអាជីវកម្មជិតខាង',
  'Student / University Discount': 'បញ្ចុះតម្លៃសិស្ស-និស្សិត',
  'Referral Program': 'កម្មវិធីណែនាំមិត្ត',
  'New category': 'ប្រភេទថ្មី', 'Create category': 'បង្កើតប្រភេទ', 'Category name *': 'ឈ្មោះប្រភេទ *',
  'Corporate, bank partner, telecom, affiliate, student, referral or your own categories, applied at checkout.': 'ក្រុមហ៊ុន ធនាគារ ទូរស័ព្ទ អ្នកផ្សព្វផ្សាយ សិស្ស-និស្សិត ការណែនាំ ឬប្រភេទផ្ទាល់ខ្លួន ដែលអនុវត្តពេលទូទាត់។'
});
I18N.add({
  'Discount for employees of partner companies.': 'ការបញ្ចុះតម្លៃសម្រាប់បុគ្គលិកក្រុមហ៊ុនដៃគូ។',
  'Promotions with banks and payment providers, such as KHQR or cards.': 'ប្រូម៉ូសិនជាមួយធនាគារ និងអ្នកផ្តល់សេវាទូទាត់ ដូចជា KHQR ឬកាត។',
  'Offers through telecom operators or loyalty and membership apps.': 'ការផ្តល់ជូនតាមរយៈក្រុមហ៊ុនទូរស័ព្ទ ឬកម្មវិធីសមាជិក។',
  'Codes from influencers, KOLs or promotion partners.': 'កូដពី Influencer, KOL ឬដៃគូផ្សព្វផ្សាយ។',
  'Discounts through neighbouring business partners.': 'ការបញ្ចុះតម្លៃតាមរយៈអាជីវកម្មជិតខាង។',
  'Discount for students and university members.': 'ការបញ្ចុះតម្លៃសម្រាប់សិស្ស និងនិស្សិត។',
  'Reward for members who refer a friend.': 'រង្វាន់សម្រាប់សមាជិកដែលណែនាំមិត្តភក្ដិ។',
  'Any other discount applied at checkout.': 'ការបញ្ចុះតម្លៃផ្សេងទៀតពេលទូទាត់។',
  'Your own category, applied at checkout.': 'ប្រភេទផ្ទាល់ខ្លួន អនុវត្តពេលទូទាត់។'
});
I18N.add({ 'Select a category': 'ជ្រើសរើសប្រភេទ', 'Choose a category.': 'សូមជ្រើសរើសប្រភេទ។', 'Choose a start date and an end date.': 'សូមជ្រើសរើសថ្ងៃចាប់ផ្តើម និងថ្ងៃបញ្ចប់។' });
I18N.add({ 'Select date': 'ជ្រើសរើសថ្ងៃ' });
/* Promo codes & discounts page, New Promotion drawer, Users page: remaining Khmer strings */
I18N.add({
  'All types': 'គ្រប់ប្រភេទ', 'Promo code': 'កូដប្រូម៉ូសិន', 'Checkout discount': 'ការបញ្ចុះតម្លៃពេលទូទាត់',
  'Exhausted': 'អស់ចំនួន', 'Inactive': 'មិនសកម្ម', 'Scheduled': 'គ្រោងទុក', 'Expired': 'ផុតកំណត់', 'Promotion': 'ប្រូម៉ូសិន',
  'Applies to': 'អនុវត្តចំពោះ', 'PROMO CODE': 'កូដប្រូម៉ូសិន', 'CHECKOUT': 'ពេលទូទាត់', 'Percentage': 'ភាគរយ', 'Fixed amount': 'ចំនួនថេរ',
  'External / Checkout': 'ខាងក្រៅ / ពេលទូទាត់', 'Membership plans': 'គម្រោងសមាជិកភាព', 'used \u00b7 unlimited': 'បានប្រើ \u00b7 គ្មានកំណត់',
  'Search promotions': 'ស្វែងរកប្រូម៉ូសិន', 'Filter by type': 'ចម្រាញ់តាមប្រភេទ', 'Filter by status': 'ចម្រាញ់តាមស្ថានភាព', 'Filter by role': 'ចម្រាញ់តាមតួនាទី',
  'On \u2013 click to turn off': 'បើក \u2013 ចុចដើម្បីបិទ', 'Off \u2013 click to turn on': 'បិទ \u2013 ចុចដើម្បីបើក',
  'Active \u2013 click to disable': 'សកម្ម \u2013 ចុចដើម្បីបិទ', 'Disabled \u2013 click to activate': 'បានបិទ \u2013 ចុចដើម្បីបើក',
  'You can\u2019t disable your own account': 'អ្នកមិនអាចបិទគណនីរបស់ខ្លួនឯងបានទេ',
  'Create a discount or offer': 'បង្កើតការបញ្ចុះតម្លៃ ឬការផ្តល់ជូន', 'Name *': 'ឈ្មោះ *', 'e.g. Summer sale': 'ឧ. បញ្ចុះតម្លៃរដូវក្តៅ', 'e.g. SPRING20': 'ឧ. SPRING20',
  'Payment method': 'វិធីទូទាត់', 'Bank Transfer only': 'ផ្ទេរប្រាក់ធនាគារតែប៉ុណ្ណោះ', 'Schedule': 'កាលវិភាគ', '(optional)': '(ស្រេចចិត្ត)', 'Discount unit': 'ឯកតាបញ្ចុះតម្លៃ',
  'Student': 'និស្សិត', 'Member referral': 'សមាជិកណែនាំ', 'KHQR partner bank': 'ធនាគារដៃគូ KHQR', 'Corporate partner': 'ក្រុមហ៊ុនដៃគូ',
  '8 staff accounts \u00b7 assign a role to control what each person can see and do.': '8 គណនីបុគ្គលិក \u00b7 កំណត់តួនាទីដើម្បីគ្រប់គ្រងអ្វីដែលម្នាក់ៗអាចមើល និងធ្វើបាន។',
  'All roles': 'គ្រប់តួនាទី', 'User': 'អ្នកប្រើប្រាស់', 'Created': 'ថ្ងៃបង្កើត', 'You': 'អ្នក',
  'Which branch this staff member works at. "All branches" gives access to every branch.': 'សាខាដែលបុគ្គលិកនេះធ្វើការ។ "គ្រប់សាខា" អនុញ្ញាតឱ្យចូលប្រើគ្រប់សាខា។',
  'e.g. Sokha Chan': 'ឧ. សុខា ចាន់', 'e.g. sokha.chan': 'ឧ. sokha.chan'
});
I18N.pat([
  [/^(\d+) plans? in the system \u00b7 All plans, or pick specific ones \(e\.g\. (.+)\)\.$/, (m, n, ex) => n + ' គម្រោងក្នុងប្រព័ន្ធ \u00b7 គ្រប់គម្រោង ឬជ្រើសរើសជាក់លាក់ (ឧ. ' + ex + ')។'],
  [/^\/ (\d+) used$/, (m, n) => '/ ' + n + ' បានប្រើ'],
  [/^Pay by (.+)$/, (m, p) => 'ទូទាត់ដោយ ' + I18N.t(p)],
  [/^(\d+) staff accounts? \u00b7 assign a role to control what each person can see and do\.$/, (m, n) => n + ' គណនីបុគ្គលិក \u00b7 កំណត់តួនាទីដើម្បីគ្រប់គ្រងអ្វីដែលម្នាក់ៗអាចមើល និងធ្វើបាន។'],
  [/^Select (.+)$/, (m, n) => 'ជ្រើសរើស ' + n],
  [/^Delete (\d+) promotions?\??$/, (m, n) => 'លុបប្រូម៉ូសិន ' + n]
]);
I18N.pat([ [/^Remove (.+)$/, (m, n) => 'លុប ' + I18N.t(n)] ]);
(function () { if (!window.I18N) return;
  I18N.add({ 'Paused': 'ផ្អាក', 'Paused – click to resume': 'ផ្អាក – ចុចដើម្បីបន្ត', 'On – click to pause': 'បើក – ចុចដើម្បីផ្អាក',
    'Expired – duplicate it to run it again': 'ផុតកំណត់ – ចម្លងដើម្បីប្រើម្ដងទៀត', 'Limit reached – increase the usage limit to reuse it': 'ដល់កំណត់ហើយ – បង្កើនចំនួនប្រើ ដើម្បីប្រើបន្ត' });
  I18N.pat([[/^Duplicate (.+)$/, (m, x) => 'ចម្លង ' + x], [/^Increase limit for (.+)$/, (m, x) => 'បង្កើនកំណត់ ' + x],
    [/^(.+) created as a paused copy\. Review .*$/, (m, x) => x + ' ត្រូវបានចម្លងជាកំណែផ្អាក។ ពិនិត្យ រួចបើកវា។']]);
})();
(function () { if (!window.I18N) return;
  I18N.add({ 'Members': 'សមាជិក', 'Promos': 'ប្រូម៉ូសិន', 'Max freeze': 'ផ្អាកអតិបរមា', 'Dependents': 'អ្នកអាស្រ័យ' });
})();
(function () { if (!window.I18N) return;
  I18N.add({ 'Price': 'តម្លៃ', 'Usage': 'ការប្រើប្រាស់', 'Limits': 'ដែនកំណត់', '/ month': '/ ខែ', '/ year': '/ ឆ្នាំ', 'No promos': 'គ្មានប្រូម៉ូសិន', 'No dependents': 'គ្មានអ្នកអាស្រ័យ' });
  I18N.pat([[/^Freeze up to (\d+) days$/, (m, n) => 'ផ្អាកបានដល់ ' + n + ' ថ្ងៃ'], [/^(\d+) members?$/, (m, n) => n + ' សមាជិក'], [/^(\d+) promos?$/, (m, n) => n + ' ប្រូម៉ូសិន'], [/^(\d+) dependents?$/, (m, n) => n + ' អ្នកអាស្រ័យ'], [/^(\$[\d.,]+) \/ year$/, (m, n) => n + ' / ឆ្នាំ']]);
})();
(function () { if (!window.I18N) return; I18N.add({ 'Show': 'បង្ហាញ', 'Hide': 'លាក់' }); })();
(function () { if (!window.I18N) return; I18N.add({ 'Login password': 'ពាក្យសម្ងាត់ចូលប្រើ', '8+ characters, a letter and a digit': '៨តួអក្សរ​ឡើង​ទៅ មានអក្សរ និងលេខ', 'Confirm Password *': 'បញ្ជាក់ពាក្យសម្ងាត់ *', 'The user signs in with their': 'អ្នកប្រើចូលដោយប្រើ', 'User ID': 'លេខសម្គាល់អ្នកប្រើ', 'and this password. At least 8 characters, with a letter and a digit.': 'និងពាក្យសម្ងាត់នេះ។ យ៉ាងតិច ៨តួអក្សរ មានអក្សរ និងលេខ។' }); })();
(function () { if (!window.I18N) return; I18N.add({ 'Print invoice': 'បោះពុម្ពវិក្កយបត្រ' }); I18N.pat([[/^Invoice (INV-\d+)$/, function (m, n) { return 'វិក្កយបត្រ ' + n; }], [/^Powered by (.+)$/, function (m, n) { return 'ដំណើរការដោយ ' + n; }]]); })();
(function () { if (!window.I18N) return; I18N.add({ 'Access': 'ការចូលប្រើ', 'All access': 'ការចូលប្រើទាំងអស់', 'Default order': 'លំដាប់ដើម', 'Name A\u2013Z': 'ឈ្មោះ A\u2013Z', 'Price: low to high': 'តម្លៃ៖ ទាបទៅខ្ពស់', 'Price: high to low': 'តម្លៃ៖ ខ្ពស់ទៅទាប', 'Most members': 'សមាជិកច្រើនជាងគេ', 'Expand all': 'បើកទាំងអស់', 'Collapse all': 'បិទទាំងអស់', 'Plan rules': 'លក្ខខណ្ឌគម្រោង', 'Access entitlements': 'សិទ្ធិចូលប្រើ', 'No facilities': 'គ្មានកន្លែង', 'Monthly': 'ប្រចាំខែ', 'Yearly': 'ប្រចាំឆ្នាំ', 'Freeze': 'ផ្អាក', 'Dependents': 'អ្នកពឹងផ្អែក', 'Perks': 'អត្ថប្រយោជន៍', 'None': 'គ្មាន', 'Unlimited': 'គ្មានដែនកំណត់', 'Included': 'រួមបញ្ចូល', 'Add-on': 'បន្ថែម', 'Optional': 'ជម្រើស', 'Priority': 'អាទិភាព' }); I18N.pat([[/^(\d+) of (\d+) facilities$/, function (m, a, b) { return a + ' ក្នុងចំណោម ' + b + ' កន្លែង'; }], [/^Includes (.+)$/, function (m, n) { return 'រួមមាន ' + n; }], [/^up to (\d+) days$/, function (m, n) { return 'រហូតដល់ ' + n + ' ថ្ងៃ'; }]]); })();

(function () { if (!window.I18N) return; I18N.pat([[/^\s*of (\d+) facilities\s*$/, function (m, n) { return ' នៃ ' + n + ' កន្លែង'; }]]); })();

(function () { if (!window.I18N) return; I18N.add({ 'All plans': 'គ្រប់គម្រោង' }); })();

(function () { if (!window.I18N) return; I18N.add({ 'Bookable classes': 'ថ្នាក់ដែលអាចកក់បាន', 'Open to members during club hours.': 'បើកសម្រាប់សមាជិកក្នុងម៉ោងបើកក្លឹប។', 'No limit on visits.': 'គ្មានកំណត់ចំនួនដងចូល។', 'Included, with priority when booking.': 'រួមបញ្ចូល ហើយមានអាទិភាពពេលកក់។', 'Only with a paid add-on on top of the plan.': 'តែជាមួយសេវាបន្ថែមដែលបង់ប្រាក់ បន្ថែមលើគម្រោង។', 'Can be added to the plan for an extra fee.': 'អាចបន្ថែមលើគម្រោងដោយបង់ថ្លៃបន្ថែម។', 'No upcoming sessions open to this plan': 'មិនមានវគ្គខាងមុខដែលបើកសម្រាប់គម្រោងនេះទេ' });
  I18N.pat([[/^Checked by: (.+)$/, function (m, n) { return 'ត្រួតពិនិត្យតាម៖ ' + n; }], [/^(\d+) upcoming sessions? across (\d+) classe?s?$/, function (m, a, b) { return a + ' វគ្គខាងមុខ ក្នុង ' + b + ' ថ្នាក់'; }], [/^Up to (\d+) visits? per (\w+); extra visits are denied\.$/, function (m, a, p) { return 'ឥតលើស ' + a + ' ដង/' + ({ week: 'សប្តាហ៍', day: 'ថ្ងៃ', year: 'ឆ្នាំ', month: 'ខែ' }[p] || p) + '; ការចូលលើសនឹងត្រូវបដិសេធ។'; }]]); })();

(function () { if (!window.I18N) return; I18N.add({ 'Attendance rate': 'អត្រាចូលរួម', 'My classes this week': 'ថ្នាក់របស់ខ្ញុំសប្តាហ៍នេះ', 'Present': 'មានវត្តមាន', 'Not marked yet': 'មិនទាន់កត់ត្រា', 'Members I coach': 'សមាជិកដែលខ្ញុំបង្វឹក', 'Class fill rate': 'អត្រាពេញថ្នាក់', 'My schedule': 'កាលវិភាគរបស់ខ្ញុំ', 'Today and the next 7 days': 'ថ្ងៃនេះ និង ៧ ថ្ងៃខាងមុខ', 'Members to follow up': 'សមាជិកត្រូវតាមដាន', 'Most no-shows in the last 4 weeks': 'អវត្តមានច្រើនបំផុតក្នុង ៤ សប្តាហ៍ចុងក្រោយ', 'No no-shows. Nice work.': 'គ្មានអ្នកអវត្តមានទេ។ ល្អណាស់។', 'No classes scheduled.': 'មិនមានថ្នាក់ក្នុងកាលវិភាគទេ។', 'No classes in the next 7 days.': 'គ្មានថ្នាក់ក្នុង ៧ ថ្ងៃខាងមុខទេ។', 'Next 7 days · booked vs. capacity': 'ក្នុង ៧ ថ្ងៃខាងមុខ · ការកក់ធៀបនឹងចំណុះ', 'No-shows': 'អវត្តមាន', 'Open roster': 'បើកបញ្ជីឈ្មោះ' });
  I18N.pat([[/^next at (\S+) · (.+)$/, function (m, t, n) { return 'បន្ទាប់ម៉ោង ' + t + ' · ' + n; }], [/^(\d+)% of (\d+) spots today$/, function (m, p, c) { return p + '% នៃ ' + c + ' កន្លែងថ្ងៃនេះ'; }], [/^last 4 weeks · (\d+) present$/, function (m, n) { return '៤ សប្តាហ៍ចុងក្រោយ · ' + n + ' មានវត្តមាន'; }], [/^(\d+) members · last 4 weeks$/, function (m, n) { return n + ' សមាជិក · ៤ សប្តាហ៍ចុងក្រោយ'; }]]); })();

(function () { if (!window.I18N) return; I18N.pat([[/^View all (\d+) in Classes$/, function (m, n) { return 'មើលទាំង ' + n + ' ក្នុងថ្នាក់'; }]]); })();

(function () { if (!window.I18N) return; I18N.add({ 'One day': 'មួយថ្ងៃ', 'Monday': 'ថ្ងៃច័ន្ទ', 'Tuesday': 'ថ្ងៃអង្គារ', 'Wednesday': 'ថ្ងៃពុធ', 'Thursday': 'ថ្ងៃព្រហស្បតិ៍', 'Friday': 'ថ្ងៃសុក្រ', 'Saturday': 'ថ្ងៃសៅរ៍', 'Sunday': 'ថ្ងៃអាទិត្យ' }); })();

(function () { if (!window.I18N) return; I18N.add({ '1 day': '១ ថ្ងៃ' }); I18N.pat([[/^\u00b7 (\d+) days?$/, function (m, n) { return '· ' + n + ' ថ្ងៃ'; }]]); })();

/* Front Desk pages: dashboard, onboarding and shift report */
I18N.add({
  "Shift report": "របាយការណ៍វេន", "Receipts": "បង្កាន់ដៃ", "Receipts collected": "ប្រាក់ទទួលតាមបង្កាន់ដៃ", "per day": "ក្នុងមួយថ្ងៃ", "per week": "ក្នុងមួយសប្ដាហ៍",
  "Admitted": "អនុញ្ញាតចូល", "Denied": "បដិសេធ", "Mar": "ខែមីនា", "Apr": "ខែមេសា", "May": "ខែឧសភា", "Jun": "ខែមិថុនា",
  "Total collected": "ប្រាក់ប្រមូលសរុប", "Cash to hand over": "សាច់ប្រាក់ត្រូវប្រគល់", "Cash collected this shift": "សាច់ប្រាក់ប្រមូលក្នុងវេននេះ", "paid in this shift": "បានបង់ក្នុងវេននេះ",
  "New members · Renewals": "សមាជិកថ្មី · ការបន្ត", "Refunds & voids": "ការសងប្រាក់ និងការលុបចោល", "Collected by payment type": "ប្រាក់ប្រមូលតាមប្រភេទទូទាត់",
  "Time": "ម៉ោង", "PAID": "បានបង់", "REFUNDED": "បានសងប្រាក់", "VOID": "បានលុបចោល", "No receipts in this shift yet.": "មិនទាន់មានបង្កាន់ដៃក្នុងវេននេះទេ។", "No receipts.": "គ្មានបង្កាន់ដៃ។",
  "Quick book": "កក់រហ័ស", "Email or Telegram": "អ៊ីមែល ឬ Telegram", "ID number": "លេខអត្តសញ្ញាណ", "Branch *": "សាខា *",
  "No dependents added. Gold Family allows up to 3. Date of birth decides Junior / Minor eligibility.": "មិនទាន់បានបន្ថែមអ្នកអាស្រ័យទេ។ ហ្គោល្ដគ្រួសារអនុញ្ញាតរហូតដល់ 3 នាក់។ ថ្ងៃកំណើតកំណត់សិទ្ធិកុមារ / អនីតិជន។",
  "Plan, promo & payment": "គម្រោង ប្រូម៉ូសិន និងការទូទាត់", "2× / month": "2× / ខែ", "2× / week": "2× / សប្ដាហ៍", "Apply": "អនុវត្ត",
  "Pick a promo or type its code and press Apply.": "ជ្រើសរើសប្រូម៉ូសិន ឬបញ្ចូលកូដ ហើយចុច អនុវត្ត។",
  "Presets are managed by Admin in Plans & promos. Capped at 20% of the plan price for Front Desk; Admin can override.": "ប្រូម៉ូសិនត្រូវបានគ្រប់គ្រងដោយអ្នកគ្រប់គ្រងក្នុង គម្រោង និងប្រូម៉ូសិន។ បុគ្គលិកទទួលភ្ញៀវបញ្ចុះបានអតិបរមា 20% នៃតម្លៃគម្រោង។ អ្នកគ្រប់គ្រងអាចលើសពីនេះបាន។",
  "Scan with any bank app": "ស្កេនជាមួយកម្មវិធីធនាគារណាមួយ", "Collect at the desk": "ទទួលប្រាក់នៅបញ្ជរ", "Tap or insert on terminal": "ប៉ះ ឬស៊កកាតលើម៉ាស៊ីន",
  "Bank Transfer": "ផ្ទេរតាមធនាគារ", "Transfer to the club account": "ផ្ទេរចូលគណនីក្លឹប",
  "name@email.com or @username": "name@email.com ឬ @username", "National ID or passport no.": "លេខអត្តសញ្ញាណប័ណ្ណ ឬលិខិតឆ្លងដែន", "Have a code? e.g. WELCOME10": "មានកូដទេ? ឧ. WELCOME10"
});
I18N.pat([ [/^(\d+) reversals?$/, (m, n) => "ការបញ្ច្រាស " + n], [/^Signed in as (.+) \((.+)\)\.$/, (m, n, r) => "បានចូលជា " + n + " (" + I18N.t(r) + ")។"] ]);

/* notification dropdown */
I18N.add({
  "Load more": "មើលបន្ថែម", "Payment received": "បានទទួលការទូទាត់", "Entry denied": "បដិសេធការចូល", "Checked in": "បានចូល", "Freeze requested": "បានស្នើសុំផ្អាក"
});
I18N.pat([
  [/^Promo live: (.+)$/, (m, c) => "ប្រូម៉ូសិនកំពុងដំណើរការ៖ " + c], [/^(.+) tapped card at the gate$/, (m, n) => n + " បានស្កេនកាតនៅច្រកចូល"],
  [/^(\d+) (min|h|d) ago$/, (m, n, u) => n + " " + ({ min: "នាទី", h: "ម៉ោង", d: "ថ្ងៃ" })[u] + "មុន"]
]);
I18N.pat([
  [/^(\$[\d,.]+) via (.+)$/, (m, v, x) => v + " តាម " + I18N.t(x)], [/^membership EXPIRED$/, () => "សមាជិកភាពផុតកំណត់"], [/^awaiting Admin$/, () => "រង់ចាំអ្នកគ្រប់គ្រង"],
  [/^(.+) (−\d+%) until (.+)$/, (m, p, d, u) => p + " " + d + " រហូតដល់ " + u]
]);
I18N.add({ "Collected by day": "ប្រាក់ប្រមូលបានតាមថ្ងៃ", "Collected by week": "ប្រាក់ប្រមូលបានតាមសប្ដាហ៍", "Paid receipts in this period": "បង្កាន់ដៃបានបង់ក្នុងរយៈពេលនេះ", "No receipts in this period.": "គ្មានបង្កាន់ដៃក្នុងរយៈពេលនេះទេ។", "Cash collected": "សាច់ប្រាក់ប្រមូលបាន" });
I18N.add({ "Search receipt or member": "ស្វែងរកបង្កាន់ដៃ ឬសមាជិក", "Search receipts": "ស្វែងរកបង្កាន់ដៃ", "All payment types": "ប្រភេទទូទាត់ទាំងអស់", "All statuses": "ស្ថានភាពទាំងអស់", "No receipts match.": "គ្មានបង្កាន់ដៃត្រូវគ្នា។" });
I18N.add({ "Payment type": "ប្រភេទទូទាត់", "Amount": "ចំនួនទឹកប្រាក់", "Share": "ចំណែក", "Hour": "ម៉ោង", "Day": "ថ្ងៃ", "Week": "សប្ដាហ៍", "Search": "ស្វែងរក" });
I18N.add({ "Discounts given": "ការបញ្ចុះតម្លៃ" });
I18N.pat([ [/^(\d+) discounted receipts?$/, (m, n) => "បង្កាន់ដៃបញ្ចុះតម្លៃ " + n] ]);
I18N.add({ "Confirm booking?": "បញ្ជាក់ការកក់?", "Confirm booking": "បញ្ជាក់ការកក់", "The member takes one spot in this session.": "សមាជិកនឹងប្រើកន្លែងមួយក្នុងវគ្គនេះ។", "Pick a session and tap Book.": "ជ្រើសរើសវគ្គ ហើយចុចកក់។", "You will be asked to confirm each booking.": "អ្នកនឹងត្រូវបញ្ជាក់រាល់ការកក់។" });
I18N.add({ "AI Member Assistant": "ជំនួយការសមាជិក AI", "Prototype · read-only": "គំរូសាកល្បង · អានបានតែប៉ុណ្ណោះ", "Ask about a member or class": "សួរអំពីសមាជិក ឬថ្នាក់", "Your question": "សំណួររបស់អ្នក", "Send": "ផ្ញើ" });

I18N.add({ 'Back to branches': 'ត្រឡប់ទៅសាខា' });
