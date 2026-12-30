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

/* ---- Khmer batch: login, dashboard, members, classes, branches, plans, reports, retention ---- */
I18N.add({
  /* login */
  'Membership management': 'ការគ្រប់គ្រងសមាជិកភាព', 'Welcome back': 'សូមស្វាគមន៍ត្រឡប់មកវិញ', 'Sign in with your username and password.': 'ចូលប្រើដោយប្រើឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់របស់អ្នក។', 'Password': 'ពាក្យសម្ងាត់', 'Remember me': 'ចងចាំខ្ញុំ', 'Sign in': 'ចូលប្រើ', 'Quick login': 'ចូលប្រើរហ័ស', 'Demo accounts · password': 'គណនីសាកល្បង · ពាក្យសម្ងាត់', 'e.g. bunna.seng': 'ឧ. bunna.seng', 'Enter your password': 'បញ្ចូលពាក្យសម្ងាត់របស់អ្នក',
  'Admin: every branch': 'អ្នកគ្រប់គ្រង៖ គ្រប់សាខា',
  /* dashboard */
  'Latest members': 'សមាជិកថ្មីៗ', 'The 5 most recent registrations': 'ការចុះឈ្មោះថ្មីៗចំនួន 5', 'View all members': 'មើលសមាជិកទាំងអស់', 'Joined': 'ចូលរួម', 'Period': 'រយៈពេល', 'Column chart': 'ក្រាហ្វជួរឈរ', 'members by plan': 'សមាជិកតាមគម្រោង', 'Coach overview': 'ទិដ្ឋភាពទូទៅរបស់គ្រូបង្វឹក', 'all done for today': 'បានបញ្ចប់ទាំងអស់សម្រាប់ថ្ងៃនេះ', 'last 4 weeks': '4 សប្ដាហ៍ចុងក្រោយ', 'booked members per day': 'សមាជិកដែលបានកក់ក្នុងមួយថ្ងៃ', 'now INSIDE': 'ឥឡូវនៅខាងក្នុង',
  /* onboarding */
  'Joining fee': 'ថ្លៃចូលរួម', 'Mode': 'របៀប', 'Billing': 'ការទូទាត់', 'Photo': 'រូបថត', 'Relationship': 'ទំនាក់ទំនង', 'Spouse': 'ប្តី ឬប្រពន្ធ', 'Child': 'កូន', 'Parent': 'ឪពុកម្តាយ', 'Sibling': 'បងប្អូន', 'Date of birth *': 'ថ្ងៃខែឆ្នាំកំណើត *', 'Allow independent entry': 'អនុញ្ញាតឱ្យចូលដោយឯករាជ្យ', 'issues a personal card number & QR': 'ចេញលេខកាតផ្ទាល់ខ្លួន និង QR', 'Add photo': 'បន្ថែមរូបថត', 'Dependent full name': 'ឈ្មោះពេញអ្នកអាស្រ័យ', 'Classes included': 'រួមមានថ្នាក់', 'No class booking': 'មិនអាចកក់ថ្នាក់', 'Family plan': 'គម្រោងគ្រួសារ', 'KHQR partner bank (5%)': 'ធនាគារដៃគូ KHQR (5%)',
  /* members */
  'Member directory, manual overrides and freezes at Riverside Sports Club. Click a row or Manage to open the member.': 'បញ្ជីសមាជិក ការកែប្រែដោយដៃ និងការផ្អាកនៅក្លឹបកីឡា Riverside។ ចុចជួរ ឬគ្រប់គ្រង ដើម្បីបើកសមាជិក។', 'Sample file': 'ឯកសារគំរូ', 'Import from Excel': 'នាំចូលពី Excel', 'Last payment': 'ការទូទាត់ចុងក្រោយ', 'No ID on file': 'គ្មានលេខអត្តសញ្ញាណ', 'dependents': 'អ្នកអាស្រ័យ', 'Search by name, ID, phone, card or plan': 'ស្វែងរកតាមឈ្មោះ លេខសម្គាល់ ទូរស័ព្ទ កាត ឬគម្រោង', 'Search members': 'ស្វែងរកសមាជិក',
  /* classes */
  'Sessions': 'វគ្គ', 'Open seats': 'កន្លែងទំនេរ', 'still available': 'នៅទំនេរ', 'by the club': 'ដោយក្លឹប', 'Compared with the previous week': 'ប្រៀបធៀបនឹងសប្ដាហ៍មុន',
  /* branches */
  'Closed': 'បិទ', 'With rooms': 'មានបន្ទប់', 'No rooms': 'គ្មានបន្ទប់', 'Rooms': 'បន្ទប់', 'Add a room to schedule classes': 'បន្ថែមបន្ទប់ដើម្បីកំណត់ពេលថ្នាក់', 'Search branch, address or room': 'ស្វែងរកសាខា អាសយដ្ឋាន ឬបន្ទប់', 'Search branches': 'ស្វែងរកសាខា', 'Filter by rooms': 'ត្រងតាមបន្ទប់', 'Add new branch': 'បន្ថែមសាខាថ្មី', 'Add a location for classes and staff.': 'បន្ថែមទីតាំងសម្រាប់ថ្នាក់ និងបុគ្គលិក។', 'Branch details': 'ព័ត៌មានសាខា', 'Branch name *': 'ឈ្មោះសាខា *', 'City / address *': 'ក្រុង / អាសយដ្ឋាន *', 'Mon–Fri opens': 'ច័ន្ទ–សុក្រ បើក', 'Mon–Fri closes': 'ច័ន្ទ–សុក្រ បិទ', 'Sat–Sun opens': 'សៅរ៍–អាទិត្យ បើក', 'Sat–Sun closes': 'សៅរ៍–អាទិត្យ បិទ', 'Rooms (optional)': 'បន្ទប់ (ស្រេចចិត្ត)', 'Add room': 'បន្ថែមបន្ទប់', 'Leave capacity empty for unlimited. You can add or change rooms later from the branch.': 'ទុកចំណុះទទេសម្រាប់គ្មានដែនកំណត់។ អ្នកអាចបន្ថែម ឬកែបន្ទប់ពេលក្រោយពីសាខា។', 'A second branch turns on branch filters across Dashboard, Schedule and Reports.': 'សាខាទីពីរនឹងបើកតម្រងសាខានៅលើផ្ទាំងគ្រប់គ្រង កាលវិភាគ និងរបាយការណ៍។', 'Add branch': 'បន្ថែមសាខា', 'e.g. Main Club - Toul Kork': 'ឧ. ក្លឹបមេ - ទួលគោក', 'Street, district, city': 'ផ្លូវ ខណ្ឌ ក្រុង',
  /* plans */
  'Duration': 'រយៈពេល', 'Created at': 'បង្កើតនៅ', 'members': 'សមាជិក', 'Search plans': 'ស្វែងរកគម្រោង', 'Active – click to turn off': 'សកម្ម – ចុចដើម្បីបិទ',
  /* income report */
  'Cash, KHQR, Card and Bank Transfer collected, by plan.': 'សាច់ប្រាក់ KHQR កាត និងការផ្ទេរប្រាក់ធនាគារ ដែលប្រមូលបាន តាមគម្រោង។', 'Total Earnings': 'ចំណូលសរុប', 'no previous data': 'គ្មានទិន្នន័យមុន', 'Monthly Growth Rate': 'អត្រាកំណើនប្រចាំខែ', 'no data for last month': 'គ្មានទិន្នន័យខែមុន', 'Top plan': 'គម្រោងកំពូល', 'Earning Overview': 'ទិដ្ឋភាពទូទៅនៃចំណូល', 'Total income': 'ចំណូលសរុប', 'Earnings per day': 'ចំណូលក្នុងមួយថ្ងៃ', 'Earnings per week': 'ចំណូលក្នុងមួយសប្ដាហ៍', 'Filter by payment type': 'ត្រងតាមប្រភេទទូទាត់',
  /* member report + retention */
  'Total vs Active members': 'សមាជិកសរុប និងសកម្ម', 'New sign-ups vs Renewals': 'ចុះឈ្មោះថ្មី និងការបន្ត', 'Net growth': 'កំណើតសុទ្ធ', 'Plan distribution': 'ការចែកចាយតាមគម្រោង', 'Retention by plan': 'ការរក្សាសមាជិកតាមគម្រោង', 'Renewal rate by plan, members due as the wedge width': 'អត្រាបន្តតាមគម្រោង ទទឹងជ្រុងគឺចំនួនសមាជិកដល់កំណត់', 'Renewal rate by plan': 'អត្រាបន្តតាមគម្រោង', 'renewed': 'បានបន្ត', 'Renewed': 'បានបន្ត', 'target reached': 'សម្រេចបានគោលដៅ', 'Due': 'ដល់កំណត់', 'none due': 'គ្មានដល់កំណត់', 'Target': 'គោលដៅ', 'At risk': 'ហានិភ័យ', 'Below target': 'ក្រោមគោលដៅ', 'All plans': 'គម្រោងទាំងអស់', 'Back to all plans': 'ត្រឡប់ទៅគម្រោងទាំងអស់', 'Lapsed (not renewed)': 'ផុតកំណត់ (មិនបានបន្ត)', 'Expiring in 30 days': 'ផុតកំណត់ក្នុង 30 ថ្ងៃ', 'At risk (no check-in 14d+)': 'ហានិភ័យ (មិនបានចូល 14 ថ្ងៃ+)', 'Lapsed members': 'សមាជិកផុតកំណត់', 'Lapsed': 'ផុតកំណត់', 'Plan': 'គម្រោង', 'No memberships came due in this period. Pick a longer period to see renewal and churn.': 'គ្មានសមាជិកភាពដល់កំណត់ក្នុងរយៈពេលនេះទេ។ ជ្រើសរយៈពេលវែងជាងនេះ ដើម្បីមើលការបន្ត និងការបាត់បង់។', 'No lapsed members in this period.': 'គ្មានសមាជិកផុតកំណត់ក្នុងរយៈពេលនេះទេ។'
});
I18N.pat([
  [/^(.+): (\d+) \((\d+)%\)$/, (m, p, n, c) => I18N.t(p) + ': ' + n + ' (' + c + '%)'],
  [/^([A-Za-z]+(?: [A-Za-z]+)?) (\d+%)$/, (m, a, b) => I18N.t(a) + ' ' + b],
  [/^Switch branch, current: (.+)$/, (m, b) => 'ប្តូរសាខា បច្ចុប្បន្ន៖ ' + I18N.t(b)],
  [/^(\d+) days per term(?: · (\$[\d,.]+) joining fee)?$/, (m, n, f) => n + ' ថ្ងៃក្នុងមួយអាណត្តិ' + (f ? ' · ថ្លៃចូលរួម ' + f : '')],
  [/^up to (\d+) family seats$/, (m, n) => 'រហូតដល់ ' + n + ' កៅអីគ្រួសារ'], [/^Up to (\d+) seats$/, (m, n) => 'រហូតដល់ ' + n + ' កៅអី'],
  [/^Dependent (\d+) photo$/, (m, n) => 'រូបថតអ្នកអាស្រ័យ ' + n], [/^Remove dependent (\d+)$/, (m, n) => 'លុបអ្នកអាស្រ័យ ' + n],
  [/^(\d+) days left$/, (m, n) => 'នៅសល់ ' + n + ' ថ្ងៃ'], [/^Expired (\d+) d ago$/, (m, n) => 'ផុតកំណត់ ' + n + ' ថ្ងៃមុន'], [/^of (.+)$/, (m, n) => 'របស់ ' + n],
  [/^(\d+) of (\d+) row\(s\) selected\.$/, (m, a, b) => 'បានជ្រើសរើស ' + a + ' នៃ ' + b + ' ជួរ។'], [/^Promo ([A-Z0-9-]+)$/, (m, c) => 'ប្រូម៉ូសិន ' + c],
  [/^(\d+) sessions? from (.+) to (.+)$/, (m, n, a, b) => n + ' វគ្គ ចាប់ពី ' + a + ' ដល់ ' + b],
  [/^(Mon–Fri|Sat–Sun) (.+)$/, (m, d, t) => (d === 'Mon–Fri' ? 'ច័ន្ទ–សុក្រ ' : 'សៅរ៍–អាទិត្យ ') + t], [/^(\d+) rooms?$/, (m, n) => n + ' បន្ទប់'], [/^(\d+) capacity$/, (m, n) => 'ចំណុះ ' + n], [/^Unlimited \+ (\d+) capacity$/, (m, n) => 'គ្មានដែនកំណត់ + ចំណុះ ' + n],
  [/^Show rooms of (.+)$/, (m, b) => 'បង្ហាញបន្ទប់របស់ ' + I18N.t(b)], [/^(.+ Club - .+) open$/, (m, b) => 'បើក ' + b], [/^View access for (.+)$/, (m, p) => 'មើលសិទ្ធិចូលរបស់ ' + I18N.t(p)],
  [/^View receipt (.+)$/, (m, r) => 'មើលបង្កាន់ដៃ ' + r], [/^Avg (.+) per receipt$/, (m, v) => 'មធ្យម ' + v + ' ក្នុងមួយបង្កាន់ដៃ'], [/^(\d+)% of earnings$/, (m, n) => n + '% នៃចំណូល'], [/^Share of (.+) collected$/, (m, v) => 'ចំណែកនៃ ' + v + ' ដែលប្រមូលបាន'],
  [/^(?:(\d\d:\d\d)|(.+ 20\d\d)): (.+\$.+)$/, (m, h, d, rest) => (h || d) + ': ' + rest.split(', ').map(x => x.replace(/^(.+?) (\$[\d,.]+)$/, (q, a, v) => I18N.t(a) + ' ' + v)).join(', ')],
  [/^(\$[\d,.]+) \(([^)]+\$[\d,.]+[^)]*)\)$/, (m, v, rest) => v + ' (' + rest.split(', ').map(x => x.replace(/^(.+?) (\$[\d,.]+)$/, (q, a, p) => I18N.t(a) + ' ' + p)).join(', ') + ')'],
  [/^(.+) tapped card$/, (m, n) => n + ' បានស្កេនកាត'],
  [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d+)$/, (m, d, n) => ({ Mon: 'ច័ន្ទ', Tue: 'អង្គារ', Wed: 'ពុធ', Thu: 'ព្រហស្បតិ៍', Fri: 'សុក្រ', Sat: 'សៅរ៍', Sun: 'អាទិត្យ' })[d] + ' ' + n],
  [/^(.+ 20\d\d): Present (\d+), No-show (\d+), Not marked yet (\d+)$/, (m, d, a, b, c) => d + ': មានវត្តមាន ' + a + ' អវត្តមាន ' + b + ' មិនទាន់កត់ ' + c],
  [/^(.+ 20\d\d) to (.+ 20\d\d)$/, (m, a, b) => a + ' ដល់ ' + b],
  [/^([+−]\d+) vs last month$/, (m, n) => n + ' ធៀបនឹងខែមុន'], [/^new vs renewed this month(?: ·)?$/, () => 'ថ្មី ធៀបនឹងបន្ត ក្នុងខែនេះ'], [/^\((\d+) new \+ (\d+) returning\) − (\d+) left, this month(?: ·)?$/, (m, a, b, c) => '(' + a + ' ថ្មី + ' + b + ' ត្រឡប់មកវិញ) − ' + c + ' ចាកចេញ ក្នុងខែនេះ'],
  [/^(.+): (\d+)% renewed \((\d+) of (\d+) due\)$/, (m, p, r, a, b) => I18N.t(p) + ': ' + r + '% បានបន្ត (' + a + ' នៃ ' + b + ' ដល់កំណត់)'], [/^(\d+) lapsed$/, (m, n) => n + ' ផុតកំណត់'], [/^renewal rate · target (\d+)%$/, (m, n) => 'អត្រាបន្ត · គោលដៅ ' + n + '%'],
  [/^(\d+) more to reach target$/, (m, n) => 'ត្រូវការ ' + n + ' ទៀតដើម្បីដល់គោលដៅ'], [/^\+ (\d+) more$/, (m, n) => '+ ' + n + ' ទៀត'], [/^(\d+) renewed of (\d+) due · target (\d+)%$/, (m, a, b, c) => a + ' បានបន្ត នៃ ' + b + ' ដល់កំណត់ · គោលដៅ ' + c + '%']
]);

I18N.add({ 'primary branch can’t be deleted': 'មិនអាចលុបសាខាចម្បងបានទេ' });
I18N.pat([
  [/^— (.+)$/, (m, x) => '— ' + I18N.t(x)],
  [/^Coach overview(.*)$/, (m, r) => 'ទិដ្ឋភាពទូទៅរបស់គ្រូបង្វឹក' + r.replace(/^ · (.+)$/, (q, x) => ' · ' + I18N.t(x))],
  [/^Delete branch(?: \((.+)\))?$/, (m, x) => 'លុបសាខា' + (x ? ' (' + I18N.t(x) + ')' : '')],
  [/^(.+), (Admin|Front Desk|Coach)$/, (m, n, r) => n + ', ' + I18N.t(r)]
]);

/* ---- Khmer batch 3: plans, members panels, cards, club, users, audit, permissions, settings ---- */
I18N.add({
  /* plan drawers + page */
  'Add a plan for checkout and promos.': 'បន្ថែមគម្រោងសម្រាប់ការទូទាត់ និងប្រូម៉ូសិន។', 'Plan details': 'ព័ត៌មានគម្រោង', 'Monthly ($) *': 'ប្រចាំខែ ($) *', 'Yearly ($) *': 'ប្រចាំឆ្នាំ ($) *', 'Joining fee ($)': 'ថ្លៃចូលរួម ($)', 'Duration (days)': 'រយៈពេល (ថ្ងៃ)',
  'Yearly can’t exceed 12× monthly. The price for a cycle you don’t sell is greyed out. The joining fee is charged once, to new members. A yearly payment always covers 365 days.': 'តម្លៃប្រចាំឆ្នាំមិនអាចលើសពី 12× ប្រចាំខែទេ។ តម្លៃនៃវដ្តដែលអ្នកមិនលក់ត្រូវបានធ្វើឱ្យប្រែពណ៌ប្រផេះ។ ថ្លៃចូលរួមត្រូវបានគិតម្តងសម្រាប់សមាជិកថ្មី។ ការបង់ប្រចាំឆ្នាំគ្របដណ្តប់ 365 ថ្ងៃជានិច្ច។',
  'Family & freeze': 'គ្រួសារ និងការផ្អាក', 'Class booking': 'ការកក់ថ្នាក់', 'Members on this plan can book classes. Turn off for plans that don’t include classes.': 'សមាជិកលើគម្រោងនេះអាចកក់ថ្នាក់បាន។ បិទសម្រាប់គម្រោងដែលមិនរួមមានថ្នាក់។', 'The main member can add family members who share this plan.': 'សមាជិកចម្បងអាចបន្ថែមសមាជិកគ្រួសារដែលប្រើគម្រោងនេះរួមគ្នា។', 'Max family seats': 'កៅអីគ្រួសារអតិបរមា', 'Access entitlements (optional)': 'សិទ្ធិចូលប្រើប្រាស់ (ស្រេចចិត្ត)', 'Access entitlements': 'សិទ្ធិចូលប្រើប្រាស់', 'Add entitlement': 'បន្ថែមសិទ្ធិចូលប្រើ',
  'Checked at the card gate. A limit counts visits per day, per week, per month, or over the whole membership term, and starts again at the end of each period.': 'ត្រួតពិនិត្យនៅច្រកស្កេនកាត។ កម្រិតរាប់ការចូលក្នុងមួយថ្ងៃ មួយសប្ដាហ៍ មួយខែ ឬពេញអាណត្តិសមាជិកភាព ហើយចាប់ផ្តើមឡើងវិញនៅចុងរយៈពេលនីមួយៗ។',
  'e.g. Student, Corporate': 'ឧ. និស្សិត ក្រុមហ៊ុន', 'Short summary shown to staff, e.g. Best for students aged 16–25': 'សេចក្តីសង្ខេបខ្លីបង្ហាញដល់បុគ្គលិក ឧ. ល្អបំផុតសម្រាប់និស្សិតអាយុ 16–25', 'Entitlement': 'សិទ្ធិចូលប្រើ', 'Choose…': 'ជ្រើសរើស…', '+ New entitlement…': '+ សិទ្ធិចូលប្រើថ្មី…', '/ day': '/ ថ្ងៃ', '/ week': '/ សប្ដាហ៍', '/ month': '/ ខែ', '/ term': '/ អាណត្តិ', 'New entitlement name': 'ឈ្មោះសិទ្ធិចូលប្រើថ្មី', 'Remove entitlement': 'លុបសិទ្ធិចូលប្រើ', 'Delete entitlement': 'លុបសិទ្ធិចូលប្រើ',
  'Back to plans': 'ត្រឡប់ទៅគម្រោង', 'members on this plan': 'សមាជិកលើគម្រោងនេះ', 'none linked': 'មិនមានភ្ជាប់', 'What members on this plan can use, and how entry is checked.': 'អ្វីដែលសមាជិកលើគម្រោងនេះអាចប្រើបាន និងរបៀបត្រួតពិនិត្យការចូល។', 'Allowed': 'អនុញ្ញាត', 'Available at': 'មាននៅ',
  /* members panels + cards */
  'Policy': 'គោលការណ៍', 'Adult': 'មនុស្សពេញវ័យ', 'Manage member': 'គ្រប់គ្រងសមាជិក', 'e.g. Goodwill extension': 'ឧ. ការពន្យារពេលដោយសុច្ឆន្ទៈ', 'Suspended members are denied at every card gate until reinstated.': 'សមាជិកដែលត្រូវផ្អាកនឹងត្រូវបដិសេធនៅគ្រប់ច្រកស្កេនកាត រហូតដល់ត្រូវបានស្តារឡើងវិញ។', 'e.g. Unpaid balance': 'ឧ. សមតុល្យមិនទាន់បង់', 'e.g. Travel, injury': 'ឧ. ការធ្វើដំណើរ ការរបួស', 'Unlink from family': 'ផ្តាច់ពីគ្រួសារ',
  'Membership cards': 'កាតសមាជិក', 'Both': 'ទាំងពីរ', 'Front': 'ខាងមុខ', 'MEMBERSHIP CARD': 'កាតសមាជិក', 'MAIN MEMBER': 'សមាជិកចម្បង', 'CARD ID': 'លេខកាត', 'Tap or scan to check in & out': 'ប៉ះ ឬស្កេនដើម្បីចូល និងចេញ', 'CARD ID · MANUAL ENTRY': 'លេខកាត · បញ្ចូលដោយដៃ', 'Type this number at the kiosk if the QR code can’t be read or the network is down.': 'វាយលេខនេះនៅកន្លែងស្កេន ប្រសិនបើមិនអាចអានកូដ QR ឬបណ្តាញមានបញ្ហា។', 'Personal & non-transferable. Present photo ID if asked. Report a lost card immediately so it can be blocked.': 'ជាកម្មសិទ្ធិផ្ទាល់ខ្លួន និងមិនអាចផ្ទេរបាន។ បង្ហាញអត្តសញ្ញាណប័ណ្ណមានរូបថតប្រសិនបើត្រូវបានស្នើសុំ។ រាយការណ៍កាតបាត់ភ្លាមៗ ដើម្បីទប់ស្កាត់។', 'LOST CARD OR NEED HELP?': 'បាត់កាត ឬត្រូវការជំនួយ?', 'Facility': 'កន្លែង', 'Card side': 'ផ្នែកកាត', 'Contactless': 'គ្មានទំនាក់ទំនង', 'QR code (illustrative)': 'កូដ QR (ឧទាហរណ៍)',
  'Member to renew': 'សមាជិកដែលត្រូវបន្ត', 'Select a member…': 'ជ្រើសរើសសមាជិក…', 'renewal': 'ការបន្ត',
  /* club + users + audit */
  'Edit branch': 'កែសាខា', 'Update the address, hours or status.': 'ធ្វើបច្ចុប្បន្នភាពអាសយដ្ឋាន ម៉ោង ឬស្ថានភាព។', 'Save branch': 'រក្សាទុកសាខា', 'Room name': 'ឈ្មោះបន្ទប់', 'Room type': 'ប្រភេទបន្ទប់', 'Studio': 'ស្ទូឌីយ៉ូ', 'Pool': 'អាងហែលទឹក', 'Search room or type': 'ស្វែងរកបន្ទប់ ឬប្រភេទ', 'Search rooms': 'ស្វែងរកបន្ទប់', 'Edit room': 'កែបន្ទប់', 'Delete room': 'លុបបន្ទប់', 'Account info': 'ព័ត៌មានគណនី', 'Edit user': 'កែអ្នកប្រើ', 'Delete backup': 'លុបការបម្រុងទុក', 'Edit club details, branches and rooms': 'កែព័ត៌មានក្លឹប សាខា និងបន្ទប់',
  'Audit log': 'កំណត់ហេតុសវនកម្ម', 'Append-only record of every change — who did it, what changed and when. Entries can\'t be edited or deleted.': 'កំណត់ត្រាបន្ថែមតែមួយផ្លូវនៃរាល់ការផ្លាស់ប្តូរ — អ្នកណាធ្វើ អ្វីដែលផ្លាស់ប្តូរ និងពេលណា។ ធាតុមិនអាចកែ ឬលុបបានទេ។', 'Export CSV': 'នាំចេញ CSV', 'Total events': 'ព្រឹត្តិការណ៍សរុប', 'Payments': 'ការទូទាត់', 'Access & club changes': 'ការផ្លាស់ប្តូរសិទ្ធិ និងក្លឹប', 'All categories': 'ប្រភេទទាំងអស់', 'Check-in': 'ចូលក្លឹប', 'Club': 'ក្លឹប', 'Actor': 'អ្នកអនុវត្ត', 'Action type': 'ប្រភេទសកម្មភាព', 'Details / reason': 'ព័ត៌មានលម្អិត / មូលហេតុ', 'Search actor, action, detail or EV-id': 'ស្វែងរកអ្នកអនុវត្ត សកម្មភាព ព័ត៌មាន ឬលេខ EV', 'Search audit log': 'ស្វែងរកកំណត់ហេតុសវនកម្ម', 'Filter by category': 'ត្រងតាមប្រភេទ', 'Permissions updated': 'បានធ្វើបច្ចុប្បន្នភាពសិទ្ធិ',
  'ADMIN': 'អ្នកគ្រប់គ្រង', 'FRONT DESK': 'ផ្នែកទទួលភ្ញៀវ', 'COACH': 'គ្រូបង្វឹក', 'Locked': 'ចាក់សោ', 'active staff': 'បុគ្គលិកសកម្ម', 'Permission matrix': 'តារាងសិទ្ធិ', 'Turn permissions on or off per role. Admin keeps every permission so nobody can lock themselves out. Nothing changes until you save.': 'បើក ឬបិទសិទ្ធិតាមតួនាទី។ អ្នកគ្រប់គ្រងរក្សាគ្រប់សិទ្ធិ ដើម្បីកុំឱ្យនរណាចាក់សោខ្លួនឯង។ គ្មានអ្វីផ្លាស់ប្តូរទេ រហូតដល់អ្នករក្សាទុក។', 'Permission': 'សិទ្ធិ', 'Page permissions': 'សិទ្ធិទំព័រ', 'Show this page in the sidebar and allow opening it': 'បង្ហាញទំព័រនេះនៅរបារចំហៀង និងអនុញ្ញាតឱ្យបើក',
  'Register members and take KHQR / Cash / Card payment': 'ចុះឈ្មោះសមាជិក និងទទួលការទូទាត់ KHQR / សាច់ប្រាក់ / កាត', 'Apply checkout discount': 'អនុវត្តការបញ្ចុះតម្លៃពេលទូទាត់', 'External / checkout discount, capped by the club limit': 'ការបញ្ចុះតម្លៃខាងក្រៅ / ពេលទូទាត់ កំណត់ដោយកម្រិតរបស់ក្លឹប', 'Override discount cap': 'រំលងកម្រិតបញ្ចុះតម្លៃ', 'Go above the discount cap at checkout': 'លើសកម្រិតបញ្ចុះតម្លៃពេលទូទាត់', 'Card check-in / out': 'ស្កេនកាតចូល / ចេញ', 'Use the self-service card gate screen': 'ប្រើអេក្រង់ច្រកស្កេនកាតដោយខ្លួនឯង', 'Live card monitor': 'ម៉ូនីទ័រកាតផ្ទាល់', 'See the INSIDE roster and live activity log': 'មើលបញ្ជីអ្នកនៅខាងក្នុង និងកំណត់ហេតុសកម្មភាពផ្ទាល់', 'Staff access override': 'បុគ្គលិករំលងការបដិសេធចូល', 'Admit a member after a denied tap, with a logged reason': 'អនុញ្ញាតសមាជិកចូលក្រោយការបដិសេធ ដោយមានមូលហេតុកត់ត្រា', 'Edit members & family': 'កែសមាជិក និងគ្រួសារ', 'View and edit a member profile, dependents and plan details': 'មើល និងកែប្រវត្តិរូបសមាជិក អ្នកអាស្រ័យ និងព័ត៌មានគម្រោង', 'Delete members': 'លុបសមាជិក', 'Permanently remove a member, single or in bulk': 'លុបសមាជិកជាអចិន្ត្រៃយ៍ ម្នាក់ ឬច្រើនក្នុងពេលតែមួយ', 'Import members': 'នាំចូលសមាជិក', 'Bulk-import members from an Excel file and download the sample': 'នាំចូលសមាជិកច្រើនពីឯកសារ Excel និងទាញយកឯកសារគំរូ', 'Override member status': 'កែស្ថានភាពសមាជិក', 'Extend or modify expiry date, suspend or reinstate an account': 'ពន្យារ ឬកែកាលបរិច្ឆេទផុតកំណត់ ផ្អាក ឬស្តារគណនីឡើងវិញ', 'Submit freeze requests': 'ដាក់សំណើផ្អាក', 'Request a freeze on behalf of a member': 'ស្នើសុំផ្អាកជំនួសសមាជិក', 'Approve / reject freezes': 'អនុម័ត / បដិសេធការផ្អាក', 'Decide pending freeze requests': 'សម្រេចលើសំណើផ្អាកដែលរង់ចាំ', 'Manage users & roles': 'គ្រប់គ្រងអ្នកប្រើ និងតួនាទី', 'Create, edit and delete staff; edit this matrix': 'បង្កើត កែ និងលុបបុគ្គលិក កែតារាងនេះ', 'Manage club & branches': 'គ្រប់គ្រងក្លឹប និងសាខា', 'Manage plans & pricing': 'គ្រប់គ្រងគម្រោង និងតម្លៃ', 'Create, edit and delete membership plans': 'បង្កើត កែ និងលុបគម្រោងសមាជិកភាព', 'Manage promos': 'គ្រប់គ្រងប្រូម៉ូសិន', 'Create and edit plan-specific promos': 'បង្កើត និងកែប្រូម៉ូសិនសម្រាប់គម្រោងជាក់លាក់', 'Manage classes': 'គ្រប់គ្រងថ្នាក់', 'Create classes, substitute coaches and cancel sessions': 'បង្កើតថ្នាក់ ជំនួសគ្រូបង្វឹក និងលុបចោលវគ្គ', 'Book classes & courts': 'កក់ថ្នាក់ និងទីលាន', 'Book members, with capacity guard': 'កក់សម្រាប់សមាជិក ដោយមានការការពារចំណុះ', 'View rosters': 'មើលបញ្ជីឈ្មោះ', 'See class and court rosters and capacity': 'មើលបញ្ជីឈ្មោះថ្នាក់ ទីលាន និងចំណុះ', 'Mark attendance': 'កត់វត្តមាន', 'Mark Present or No-show': 'កត់ថាមានវត្តមាន ឬអវត្តមាន', 'Refund payments': 'សងប្រាក់ការទូទាត់', 'Refund a customer invoice when needed (voiding stays Admin-only)': 'សងវិក្កយបត្ររបស់អតិថិជនពេលចាំបាច់ (ការបោះបង់នៅតែសម្រាប់អ្នកគ្រប់គ្រងតែប៉ុណ្ណោះ)', 'Daily shift receipts': 'បង្កាន់ដៃវេនប្រចាំថ្ងៃ', 'See today’s receipts and shift cash': 'មើលបង្កាន់ដៃថ្ងៃនេះ និងសាច់ប្រាក់វេន', 'All receipts & income': 'បង្កាន់ដៃ និងចំណូលទាំងអស់', 'Executive income and the full receipts history': 'ចំណូលថ្នាក់ដឹកនាំ និងប្រវត្តិបង្កាន់ដៃពេញលេញ', 'All permissions saved and live.': 'បានរក្សាទុក និងអនុវត្តគ្រប់សិទ្ធិ។', 'Restore defaults': 'ស្តារលំនាំដើម', 'Reset changes': 'កំណត់ការផ្លាស់ប្តូរឡើងវិញ', 'Save & apply permissions': 'រក្សាទុក និងអនុវត្តសិទ្ធិ', 'Core admin privileges are locked': 'សិទ្ធិស្នូលរបស់អ្នកគ្រប់គ្រងត្រូវបានចាក់សោ', 'Admin always has full access (locked)': 'អ្នកគ្រប់គ្រងមានសិទ្ធិពេញលេញជានិច្ច (ចាក់សោ)',
  /* settings: entitlements, hours, backup */
  'Manage your profile, account, notifications and appearance, plus club opening hours and daily backups.': 'គ្រប់គ្រងប្រវត្តិរូប គណនី ការជូនដំណឹង និងរូបរាង ព្រមទាំងម៉ោងបើកក្លឹប និងការបម្រុងទុកប្រចាំថ្ងៃ។', 'Entitlements': 'សិទ្ធិចូលប្រើប្រាស់', 'Club hours': 'ម៉ោងបើកក្លឹប', 'Daily backup': 'ការបម្រុងទុកប្រចាំថ្ងៃ',
  'The catalog of things a plan can include. Create an entitlement once here, then pick it in any plan — no retyping, no duplicates.': 'កាតាឡុកនៃអ្វីដែលគម្រោងអាចរួមបញ្ចូល។ បង្កើតសិទ្ធិចូលប្រើម្តងនៅទីនេះ រួចជ្រើសរើសក្នុងគម្រោងណាមួយ — មិនបាច់វាយឡើងវិញ មិនមានស្ទួន។', 'Door / zone': 'ទ្វារ / តំបន់', 'How it’s checked': 'របៀបត្រួតពិនិត្យ', 'Add to catalog': 'បន្ថែមទៅកាតាឡុក', 'Used by': 'ប្រើដោយ', 'Built-in': 'មានស្រាប់', 'Pool gate card scan + family seat check': 'ស្កេនកាតនៅច្រកអាងហែលទឹក + ពិនិត្យកៅអីគ្រួសារ', 'Booking ledger + court check-in': 'បញ្ជីកក់ + ចូលទីលាន', 'Wet-area gate tap + session duration timer': 'ប៉ះនៅច្រកតំបន់សើម + កម្មវិធីកំណត់ម៉ោងវគ្គ', 'Zone/Floor QR check-in': 'ស្កេន QR ចូលតំបន់ / ជាន់', 'Machine-group entitlement check (Cardio/Cable/Smart racks)': 'ពិនិត្យសិទ្ធិក្រុមម៉ាស៊ីន (Cardio/Cable/Smart racks)', 'Add-on SKU check in active subscription': 'ពិនិត្យ SKU បន្ថែមក្នុងការជាវដែលកំពុងសកម្ម', 'Built-in entitlements are locked. Custom ones can be renamed (plans, members’ add-ons and past visits follow the new name) and deleted once no plan uses them.': 'សិទ្ធិចូលប្រើដែលមានស្រាប់ត្រូវបានចាក់សោ។ សិទ្ធិផ្ទាល់ខ្លួនអាចប្តូរឈ្មោះបាន (គម្រោង ផ្នែកបន្ថែមរបស់សមាជិក និងការចូលពីមុនប្តូរតាមឈ្មោះថ្មី) ហើយអាចលុបបានពេលគ្មានគម្រោងប្រើ។', 'e.g. Yoga Studio': 'ឧ. ស្ទូឌីយ៉ូយ៉ូហ្គា', 'Same as the name': 'ដូចឈ្មោះ', 'e.g. Studio door QR scan': 'ឧ. ស្កេន QR ទ្វារស្ទូឌីយ៉ូ',
  'When the club and each zone are open. A zone can never be open while the club is closed.': 'ពេលណាក្លឹប និងតំបន់នីមួយៗបើក។ តំបន់មិនអាចបើកបានទេ ពេលក្លឹបបិទ។', 'Club global hours': 'ម៉ោងសកលរបស់ក្លឹប', 'Opening hours for the whole club, per day of the week.': 'ម៉ោងបើកសម្រាប់ក្លឹបទាំងមូល តាមថ្ងៃក្នុងសប្ដាហ៍។', 'Zone / facility hours': 'ម៉ោងតំបន់ / កន្លែងសម្រាប់', 'Leave on “Club hours”, or give a zone its own hours and open days.': 'ទុកលើ «ម៉ោងក្លឹប» ឬកំណត់ម៉ោង និងថ្ងៃបើកដាច់ដោយឡែកឱ្យតំបន់។', 'Enforce hours at card gates': 'អនុវត្តម៉ោងនៅច្រកស្កេនកាត', 'Deny card taps outside opening hours with the reason “Outside hours”. Off = hours are informational only.': 'បដិសេធការស្កេនកាតក្រៅម៉ោងបើក ដោយមូលហេតុ «ក្រៅម៉ោង»។ បិទ = ម៉ោងគ្រាន់តែជាព័ត៌មាន។', 'Save hours': 'រក្សាទុកម៉ោង', 'Reset to defaults': 'កំណត់ឡើងវិញទៅលំនាំដើម', 'Open this day': 'បើកថ្ងៃនេះ', 'Follow club hours': 'តាមម៉ោងក្លឹប', 'Open days': 'ថ្ងៃបើក', 'Enforce hours': 'អនុវត្តម៉ោង',
  'A full snapshot of members, receipts, classes, plans and settings, kept in this browser. Download a copy to store it elsewhere.': 'រូបថតពេញលេញនៃសមាជិក បង្កាន់ដៃ ថ្នាក់ គម្រោង និងការកំណត់ រក្សាទុកក្នុងកម្មវិធីរុករកនេះ។ ទាញយកច្បាប់ចម្លងដើម្បីរក្សាទុកកន្លែងផ្សេង។', 'Last backup': 'ការបម្រុងទុកចុងក្រោយ', 'Next daily backup': 'ការបម្រុងទុកប្រចាំថ្ងៃបន្ទាប់', 'Stored': 'បានរក្សាទុក', 'Create a backup automatically once a day': 'បង្កើតការបម្រុងទុកដោយស្វ័យប្រវត្តិម្តងក្នុងមួយថ្ងៃ', 'Backup time': 'ម៉ោងបម្រុងទុក', 'Runs the first time the app is open after this time': 'ដំណើរការលើកដំបូងដែលកម្មវិធីបើកបន្ទាប់ពីម៉ោងនេះ', 'Keep backups': 'រក្សាការបម្រុងទុក', 'Older backups are removed automatically': 'ការបម្រុងទុកចាស់ៗត្រូវបានលុបដោយស្វ័យប្រវត្តិ', 'Save backup settings': 'រក្សាទុកការកំណត់ការបម្រុងទុក', 'Back up now': 'បម្រុងទុកឥឡូវនេះ', 'Backups': 'ការបម្រុងទុក', 'Backup': 'ការបម្រុងទុក', 'Contents': 'មាតិកា', 'Daily': 'ប្រចាំថ្ងៃ', 'Download backup': 'ទាញយកការបម្រុងទុក', 'Restore this backup': 'ស្តារការបម្រុងទុកនេះ',
  /* misc */
  'custom': 'ផ្ទាល់ខ្លួន', 'to': 'ដល់'
});
I18N.pat([
  [/^(ADMIN|FRONT DESK|COACH): (.+?)( \(locked\))?$/, (m, r, p, l) => I18N.t(r) + ': ' + I18N.t(p) + (l ? ' (ចាក់សោ)' : '')],
  [/^Account menu — (.+), (Admin|Front Desk|Coach)$/, (m, n, r) => 'ម៉ឺនុយគណនី — ' + n + ', ' + I18N.t(r)], [/^(.+), (Admin|Front Desk|Coach)$/, (m, n, r) => I18N.t(n) + ', ' + I18N.t(r)],
  [/^Alert types for (.+)$/, (m, r) => 'ប្រភេទការជូនដំណឹងសម្រាប់ ' + I18N.t(r)],
  [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec) (\d+), (\d{4})$/, (m, mo, d, y) => d + ' ខែ' + ({ Jan: 'មករា', Feb: 'កុម្ភៈ', Mar: 'មីនា', Apr: 'មេសា', May: 'ឧសភា', Jun: 'មិថុនា', Jul: 'កក្កដា', Aug: 'សីហា', Sep: 'កញ្ញា', Sept: 'កញ្ញា', Oct: 'តុលា', Nov: 'វិច្ឆិកា', Dec: 'ធ្នូ' })[mo] + ' ' + y],
  [/^\/ (\d+) permissions enabled$/, (m, n) => '/ បានបើកសិទ្ធិ ' + n], [/^Created (.+)$/, (m, d) => 'បង្កើតនៅ ' + d], [/^Save (\$[\d,.]+) a year$/, (m, v) => 'សន្សំបាន ' + v + ' ក្នុងមួយឆ្នាំ'], [/^(\d+) days \(monthly\)$/, (m, n) => n + ' ថ្ងៃ (ប្រចាំខែ)'], [/^(\d+) days \(yearly\)$/, (m, n) => n + ' ថ្ងៃ (ប្រចាំឆ្នាំ)'],
  [/^Dependent \((.+)\) of$/, (m, r) => 'អ្នកអាស្រ័យ (' + I18N.t(r) + ') របស់'], [/^shares the (.+) plan; own card (.+)\.$/, (m, p, c) => 'ប្រើគម្រោង' + I18N.t(p) + 'រួមគ្នា; កាតផ្ទាល់ខ្លួន ' + c + '។'],
  [/^card (RSC-\d+)$/, (m, c) => 'កាត ' + c], [/^joined (.+)$/, (m, d) => 'ចូលរួម ' + d], [/^Booked (.+) on (.+)$/, (m, n, d) => 'បានកក់ ' + n + ' នៅ ' + d], [/^Joined on (.+) plan\. Total (.+)$/, (m, p, t) => 'ចូលរួមលើគម្រោង' + I18N.t(p) + '។ សរុប ' + t], [/^Paid (\$[\d,.]+) by (.+)$/, (m, v, x) => 'បានបង់ ' + v + ' តាម ' + I18N.t(x)], [/^(\d+) records?$/, (m, n) => n + ' កំណត់ត្រា'],
  [/^(SILVER|GOLD|PLATINUM)( • FAMILY)?$/, (m, p, f) => ({ SILVER: 'ស៊ីលវើរ', GOLD: 'ហ្គោល្ដ', PLATINUM: 'ផ្លាទីន' })[p] + (f ? ' • គ្រួសារ' : '')], [/^Membership card (front|back) — (.+)$/, (m, s, n) => 'កាតសមាជិក' + (s === 'front' ? 'ខាងមុខ' : 'ខាងក្រោយ') + ' — ' + n],
  [/^(Silver|Gold Family|Platinum)(?:, (Silver|Gold Family|Platinum))+$/, m => m.split(', ').map(x => I18N.t(x)).join(', ')], [/^(\d+) plans?$/, (m, n) => n + ' គម្រោង'],
  [/^today: (.+)$/, (m, t) => 'ថ្ងៃនេះ៖ ' + t], [/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) open$/, (m, d) => 'បើក' + ({ Monday: 'ថ្ងៃច័ន្ទ', Tuesday: 'ថ្ងៃអង្គារ', Wednesday: 'ថ្ងៃពុធ', Thursday: 'ថ្ងៃព្រហស្បតិ៍', Friday: 'ថ្ងៃសុក្រ', Saturday: 'ថ្ងៃសៅរ៍', Sunday: 'ថ្ងៃអាទិត្យ' })[d]], [/^(.+) follows club hours$/, (m, z) => I18N.t(z) + ' តាមម៉ោងក្លឹប'], [/^(today|tomorrow) at (.+)$/, (m, d, t) => (d === 'today' ? 'ថ្ងៃនេះ' : 'ថ្ងៃស្អែក') + ' ម៉ោង ' + t], [/^(\d+ KB) · Daily backup$/, (m, k) => k + ' · ការបម្រុងទុកប្រចាំថ្ងៃ'],
  [/^vs previous (\d+) days?$/, (m, n) => 'ធៀបនឹង ' + n + ' ថ្ងៃមុន'], [/^([+−-]?[\d.]+) pts$/, (m, n) => n + ' ពិន្ទុ']
]);

I18N.add({ 'Page access': 'សិទ្ធិចូលទំព័រ', 'Print': 'បោះពុម្ព', 'this month': 'ខែនេះ', 'this week': 'សប្ដាហ៍នេះ', 'today': 'ថ្ងៃនេះ' });
I18N.pat([[/^(.+) left after (\d+) min$/, (m, n, k) => n + ' ចាកចេញក្រោយ ' + k + ' នាទី']]);

I18N.add({
  'Outside hours': 'ក្រៅម៉ោងធ្វើការ', 'Daily backup completed': 'ការបម្រុងទុកប្រចាំថ្ងៃបានបញ្ចប់', 'Accent color': 'ពណ៌ចម្បង', 'Log out': 'ចាកចេញ', 'Demo role': 'តួនាទីសាកល្បង',
  'Mark all read': 'សម្គាល់ថាបានអានទាំងអស់', 'Monthly & yearly': 'ប្រចាំខែ និងប្រចាំឆ្នាំ', 'Who expires this week?': 'តើនរណាផុតកំណត់សប្ដាហ៍នេះ?',
  'Which classes have space today?': 'តើថ្នាក់ណាមានកន្លែងទំនេរថ្ងៃនេះ?', 'Can Dara use the pool?': 'តើដារ៉ាអាចប្រើស្រះទឹកបានទេ?', 'Draft a renewal message for Dara': 'សរសេរសារបន្តសមាជិកភាពសម្រាប់ដារ៉ា',
  'No sessions with space': 'គ្មានវគ្គដែលមានកន្លែងទំនេរ', 'Custom discount': 'បញ្ចុះតម្លៃផ្ទាល់ខ្លួន', 'Enter a reason for the custom discount.': 'សូមបញ្ចូលមូលហេតុនៃការបញ្ចុះតម្លៃផ្ទាល់ខ្លួន។',
  'Your role cannot apply discounts.': 'តួនាទីរបស់អ្នកមិនអាចអនុវត្តការបញ្ចុះតម្លៃបានទេ។', 'Invoice No.': 'លេខវិក្កយបត្រ', 'Club Access Card': 'កាតចូលក្លឹប', 'Total (USD)': 'សរុប (USD)', 'Total (KHR)': 'សរុប (KHR)',
  'Exchange rate': 'អត្រាប្ដូរប្រាក់', 'Thank you!': 'សូមអរគុណ!', 'Powered by': 'ដំណើរការដោយ', 'Member name is required.': 'សូមបញ្ចូលឈ្មោះសមាជិក។', 'Phone number is required.': 'សូមបញ្ចូលលេខទូរសព្ទ។',
  'Enter a valid email (name@email.com) or Telegram username (@username).': 'សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ (name@email.com) ឬឈ្មោះ Telegram (@username)។', 'Choose a branch.': 'សូមជ្រើសរើសសាខា។',
  'That plan is not available at the selected branch.': 'គម្រោងនោះមិនមាននៅសាខាដែលបានជ្រើសរើសទេ។', 'Cash tendered is less than the total due.': 'ប្រាក់សាច់បានទទួលតិចជាងចំនួនសរុបត្រូវបង់។', 'Checked out': 'បានចាកចេញ',
  'Membership expired. Please renew at the Front Desk.': 'សមាជិកភាពផុតកំណត់។ សូមបន្តនៅផ្នែកទទួលភ្ញៀវ។', 'Membership is frozen. Please contact the Front Desk.': 'សមាជិកភាពត្រូវបានផ្អាក។ សូមទាក់ទងផ្នែកទទួលភ្ញៀវ។',
  'No pending requests match your search.': 'គ្មានសំណើរង់ចាំដែលត្រូវនឹងការស្វែងរកទេ។', 'Date of birth': 'ថ្ងៃខែឆ្នាំកំណើត', 'Billing term': 'រយៈពេលបង់ប្រាក់', 'Main member ID': 'លេខសម្គាល់សមាជិកមេ', 'Card ID': 'លេខកាត', 'Expiry date': 'ថ្ងៃផុតកំណត់',
  'This is not a valid .xlsx file.': 'នេះមិនមែនជាឯកសារ .xlsx ត្រឹមត្រូវទេ។', 'Unsupported compression in this file.': 'ឯកសារនេះប្រើការបង្ហាប់ដែលមិនគាំទ្រ។', 'No worksheet found in this file.': 'រកមិនឃើញសន្លឹកកិច្ចការក្នុងឯកសារនេះទេ។',
  'Column "Full name" was not found. Use the sample file as a template.': 'រកមិនឃើញជួរ "Full name" ទេ។ សូមប្រើឯកសារគំរូជាទម្រង់។', 'Full name is required.': 'សូមបញ្ចូលឈ្មោះពេញ។', 'Date of birth must be YYYY-MM-DD.': 'ថ្ងៃខែឆ្នាំកំណើតត្រូវមានទម្រង់ YYYY-MM-DD។',
  'Phone is required for a main member.': 'សមាជិកមេត្រូវមានលេខទូរសព្ទ។', 'Already a member (same name and phone).': 'ជាសមាជិករួចហើយ (ឈ្មោះ និងលេខទូរសព្ទដូចគ្នា)។', 'Email or Telegram is not valid.': 'អ៊ីមែល ឬ Telegram មិនត្រឹមត្រូវ។',
  'Billing term must be Monthly or Yearly.': 'រយៈពេលបង់ប្រាក់ត្រូវជា Monthly ឬ Yearly។', 'Joined and Expiry must be YYYY-MM-DD.': 'ថ្ងៃចូលរួម និងថ្ងៃផុតកំណត់ត្រូវមានទម្រង់ YYYY-MM-DD។', 'No main member above this row to attach to.': 'គ្មានសមាជិកមេនៅលើជួរនេះដើម្បីភ្ជាប់ទេ។',
  'Relationship must be Spouse, Child, Parent or Sibling.': 'ទំនាក់ទំនងត្រូវជា Spouse, Child, Parent ឬ Sibling។', 'Date of birth is required for a Child.': 'កុមារត្រូវមានថ្ងៃខែឆ្នាំកំណើត។', 'Members imported': 'បាននាំចូលសមាជិក',
  'Please choose an Excel .xlsx file. Download the sample file for the layout.': 'សូមជ្រើសរើសឯកសារ Excel .xlsx។ ទាញយកឯកសារគំរូដើម្បីមើលទម្រង់។', 'That file is over 5 MB.': 'ឯកសារនោះធំជាង 5 MB។', 'Could not read that file.': 'មិនអាចអានឯកសារនោះបានទេ។',
  'Main member': 'សមាជិកមេ', 'What to enter': 'អ្វីដែលត្រូវបញ្ចូល', 'Ignored on import: the system assigns M-xxxx.': 'មិនគិតពេលនាំចូល៖ ប្រព័ន្ធកំណត់ M-xxxx ដោយស្វ័យប្រវត្តិ។',
  'Required for main members. Optional for dependents.': 'ចាំបាច់សម្រាប់សមាជិកមេ។ ជាជម្រើសសម្រាប់អ្នកអាស្រ័យ។', 'Email / Telegram': 'អ៊ីមែល / Telegram', 'Use either: name@email.com or @username.': 'ប្រើមួយក្នុងចំណោម៖ name@email.com ឬ @username។',
  'National ID or passport, 4-20 letters, digits, spaces or dashes.': 'អត្តសញ្ញាណប័ណ្ណ ឬលិខិតឆ្លងដែន ៤-២០ តួអក្សរ លេខ ដកឃ្លា ឬសញ្ញាដក។', 'Monthly or Yearly': 'ប្រចាំខែ ឬប្រចាំឆ្នាំ', 'Main member or Dependent': 'សមាជិកមេ ឬអ្នកអាស្រ័យ',
  'Dependents only: the ID of an existing main member. Leave blank to attach the dependent to the main-member row above it.': 'សម្រាប់អ្នកអាស្រ័យប៉ុណ្ណោះ៖ លេខសម្គាល់សមាជិកមេដែលមាន។ ទុកទទេដើម្បីភ្ជាប់ទៅជួរសមាជិកមេនៅខាងលើ។',
  'Dependents only: Spouse, Child, Parent or Sibling.': 'សម្រាប់អ្នកអាស្រ័យប៉ុណ្ណោះ៖ Spouse, Child, Parent ឬ Sibling។', 'Ignored on import: a card is issued automatically (dependents only if adult).': 'មិនគិតពេលនាំចូល៖ កាតត្រូវបានចេញដោយស្វ័យប្រវត្តិ (អ្នកអាស្រ័យតែពេញវ័យប៉ុណ្ណោះ)។',
  'Joined / Expiry date': 'ថ្ងៃចូលរួម / ថ្ងៃផុតកំណត់', 'Ignored on import: status follows the expiry date.': 'មិនគិតពេលនាំចូល៖ ស្ថានភាពអនុវត្តតាមថ្ងៃផុតកំណត់។', 'The two rows on the Members sheet are examples. Delete them before use.': 'ជួរទាំងពីរនៅលើសន្លឹកសមាជិកគឺជាឧទាហរណ៍។ សូមលុបមុនប្រើ។',
  'Sample file downloaded.': 'បានទាញយកឯកសារគំរូ។', 'Ends today': 'ផុតកំណត់ថ្ងៃនេះ', 'Class cancelled': 'ថ្នាក់ត្រូវបានលុបចោល', 'Today (shift)': 'ថ្ងៃនេះ (វេន)', 'Gross collected': 'ចំណូលសរុបដែលប្រមូលបាន', 'Previous period net': 'ចំណូលសុទ្ធរយៈពេលមុន',
  'Change vs previous period (%)': 'ការប្ដូរធៀបរយៈពេលមុន (%)', 'Share of gross (%)': 'ចំណែកនៃចំណូលសរុប (%)', 'By plan': 'តាមគម្រោង', 'By week': 'តាមសប្ដាហ៍', 'By day': 'តាមថ្ងៃ', 'Denied taps': 'ការស្កេនត្រូវបានបដិសេធ', 'Expiring within 30 days': 'ផុតកំណត់ក្នុង ៣០ ថ្ងៃ',
  'Share (%)': 'ចំណែក (%)', 'Primary memberships expiring': 'សមាជិកភាពមេដែលជិតផុតកំណត់', 'At least one plan is required': 'ត្រូវការយ៉ាងហោចណាស់គម្រោងមួយ', 'Not allowed': 'មិនអនុញ្ញាត', 'Class booking is turned off for this plan.': 'ការកក់ថ្នាក់ត្រូវបានបិទសម្រាប់គម្រោងនេះ។',
  'Any payment method': 'វិធីបង់ប្រាក់ណាមួយ', 'They can no longer be applied at checkout. Past receipts keep them for the record. This can’t be undone.': 'ពួកវាមិនអាចអនុវត្តពេលទូទាត់បានទៀតទេ។ បង្កាន់ដៃចាស់រក្សាទុកសម្រាប់កំណត់ត្រា។ មិនអាចត្រឡប់វិញបានទេ។', 'Freeze request': 'សំណើផ្អាក',
  'Search member or access point': 'ស្វែងរកសមាជិក ឬចំណុចចូល', 'Search access log': 'ស្វែងរកកំណត់ត្រាចូល', 'You have unsaved permission changes.': 'អ្នកមានការផ្លាស់ប្ដូរសិទ្ធិដែលមិនទាន់រក្សាទុក។', 'Card gate': 'ច្រកកាត',
  'Shown on receipts and the member card.': 'បង្ហាញនៅលើបង្កាន់ដៃ និងកាតសមាជិក។', 'Club name *': 'ឈ្មោះក្លឹប *', 'City / country': 'ទីក្រុង / ប្រទេស', 'Primary branch changed': 'បានប្ដូរសាខាមេ', 'Name must be at least 2 characters.': 'ឈ្មោះត្រូវមានយ៉ាងហោចណាស់ ២ តួអក្សរ។',
  'Custom entitlement check': 'ការពិនិត្យសិទ្ធិផ្ទាល់ខ្លួន', 'Access entitlement added': 'បានបន្ថែមសិទ្ធិចូលប្រើ', 'No rooms match your search.': 'គ្មានបន្ទប់ត្រូវនឹងការស្វែងរកទេ។', 'No rooms yet. Use Add Room to create the first one.': 'មិនទាន់មានបន្ទប់ទេ។ ប្រើ Add Room ដើម្បីបង្កើតបន្ទប់ដំបូង។',
  'Choose the branch this room belongs to.': 'សូមជ្រើសរើសសាខាដែលបន្ទប់នេះជាកម្មសិទ្ធិ។', 'Room / studio name *': 'ឈ្មោះបន្ទប់ / ស្ទូឌីយ៉ូ *', 'Max capacity *': 'ចំណុះអតិបរមា *', 'Please choose a JPG, PNG or WebP image.': 'សូមជ្រើសរើសរូបភាព JPG, PNG ឬ WebP។',
  'That image is larger than 5 MB.': 'រូបភាពនោះធំជាង 5 MB។', 'That image could not be read.': 'មិនអាចអានរូបភាពនោះបានទេ។', 'Photo added.': 'បានបន្ថែមរូបថត។', 'Photo updated.': 'បានធ្វើបច្ចុប្បន្នភាពរូបថត។',
  'They will lose access immediately. This can’t be undone.': 'ពួកគេនឹងបាត់សិទ្ធិចូលភ្លាមៗ។ មិនអាចត្រឡប់វិញបានទេ។', 'Their rooms are deleted with them. This can’t be undone.': 'បន្ទប់របស់ពួកគេត្រូវលុបជាមួយ។ មិនអាចត្រឡប់វិញបានទេ។', 'This can’t be undone.': 'មិនអាចត្រឡប់វិញបានទេ។',
  'Manage freeze': 'គ្រប់គ្រងការផ្អាក', 'Expired accounts cannot be frozen — renew first.': 'គណនីផុតកំណត់មិនអាចផ្អាកបានទេ — សូមបន្តជាមុន។', 'Reinstate the account before freezing.': 'សូមស្ដារគណនីឡើងវិញមុនផ្អាក។', 'Junior / Minor': 'យុវជន / អនីតិជន',
  'Payments & refunds': 'ការទូទាត់ និងការសងប្រាក់', 'Payments received, refunds and voided invoices': 'ការទូទាត់ដែលបានទទួល ការសងប្រាក់ និងវិក្កយបត្រដែលលុបចោល', 'Promo codes going live or ending': 'កូដប្រូម៉ូសិនចាប់ផ្ដើម ឬបញ្ចប់', 'Members tapping in at a gate': 'សមាជិកស្កេនចូលនៅច្រក',
  'Members tapping out': 'សមាជិកស្កេនចេញ', 'Denied entries and suspended accounts': 'ការចូលដែលត្រូវបានបដិសេធ និងគណនីដែលត្រូវផ្អាក', 'Class updates': 'ព័ត៌មានថ្មីអំពីថ្នាក់', 'Classes scheduled or cancelled': 'ថ្នាក់ដែលបានកំណត់ពេល ឬលុបចោល', 'Club & staff changes': 'ការផ្លាស់ប្ដូរក្លឹប និងបុគ្គលិក',
  'Users, branches and rooms': 'អ្នកប្រើ សាខា និងបន្ទប់', 'Confirm delete': 'បញ្ជាក់ការលុប', 'Plan can’t book classes': 'គម្រោងមិនអាចកក់ថ្នាក់បានទេ', 'Plan not eligible': 'គម្រោងមិនមានសិទ្ធិ', 'Enter a price to see what members pay.': 'បញ្ចូលតម្លៃដើម្បីមើលអ្វីដែលសមាជិកបង់។',
  'Update pricing, limits and access.': 'ធ្វើបច្ចុប្បន្នភាពតម្លៃ ដែនកំណត់ និងសិទ្ធិចូលប្រើ។', 'It can no longer be applied at checkout. Past receipts keep the code for the record. This can’t be undone.': 'វាមិនអាចអនុវត្តពេលទូទាត់បានទៀតទេ។ បង្កាន់ដៃចាស់រក្សាកូដទុកសម្រាប់កំណត់ត្រា។ មិនអាចត្រឡប់វិញបានទេ។',
  'They disappear from checkout. This can’t be undone.': 'ពួកវាបាត់ពីការទូទាត់។ មិនអាចត្រឡប់វិញបានទេ។', 'It disappears from checkout. This can’t be undone.': 'វាបាត់ពីការទូទាត់។ មិនអាចត្រឡប់វិញបានទេ។', 'Log out?': 'ចាកចេញ?', 'You will be signed out of this session and need to sign in again.': 'អ្នកនឹងត្រូវចាកចេញពីវគ្គនេះ ហើយត្រូវចូលម្ដងទៀត។',
  'Reset all demo data?': 'កំណត់ទិន្នន័យសាកល្បងទាំងអស់ឡើងវិញ?', 'Members, receipts, bookings and settings return to the original sample data. Your role and preferences are kept.': 'សមាជិក បង្កាន់ដៃ ការកក់ និងការកំណត់ត្រឡប់ទៅទិន្នន័យគំរូដើម។ តួនាទី និងចំណូលចិត្តរបស់អ្នកត្រូវបានរក្សា។',
  'It can no longer be picked at checkout. Past receipts keep it for the record. This can’t be undone.': 'វាមិនអាចជ្រើសរើសពេលទូទាត់បានទៀតទេ។ បង្កាន់ដៃចាស់រក្សាទុកសម្រាប់កំណត់ត្រា។ មិនអាចត្រឡប់វិញបានទេ។', 'Discount ($)': 'បញ្ចុះតម្លៃ ($)', 'Chart data': 'ទិន្នន័យតារាង', 'Access removed': 'បានដកសិទ្ធិចូលប្រើ', 'Member deleted': 'បានលុបសមាជិក',
  'You cannot delete your own account.': 'អ្នកមិនអាចលុបគណនីផ្ទាល់ខ្លួនបានទេ។', 'At least one active Admin must remain.': 'ត្រូវមាន Admin សកម្មយ៉ាងហោចណាស់ម្នាក់។', 'User deleted': 'បានលុបអ្នកប្រើ', 'Club hours reset': 'បានកំណត់ម៉ោងក្លឹបឡើងវិញ', 'Default opening hours restored': 'បានស្ដារម៉ោងបើកលំនាំដើម', 'Hours reset to defaults.': 'បានកំណត់ម៉ោងទៅលំនាំដើម។',
  'Not enough browser storage for a backup. Delete an old one or download it first.': 'ទំហំផ្ទុកក្នុងកម្មវិធីរុករកមិនគ្រប់គ្រាន់សម្រាប់ការបម្រុងទុកទេ។ សូមលុបចាស់ ឬទាញយកជាមុន។', 'Backup created': 'បានបង្កើតការបម្រុងទុក', 'That backup is no longer stored in this browser.': 'ការបម្រុងទុកនោះមិនត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករកនេះទៀតទេ។',
  'Backup downloaded.': 'បានទាញយកការបម្រុងទុក។', 'Backup deleted': 'បានលុបការបម្រុងទុក', 'Backup deleted.': 'បានលុបការបម្រុងទុក។', 'That backup is damaged.': 'ការបម្រុងទុកនោះខូច។', 'Backup restored': 'បានស្ដារការបម្រុងទុក', 'Live demo feed on.': 'បើកព័ត៌មានផ្ទាល់សាកល្បង។', 'Live demo feed off.': 'បិទព័ត៌មានផ្ទាល់សាកល្បង។',
  'Demo data reset.': 'បានកំណត់ទិន្នន័យសាកល្បងឡើងវិញ។', 'Account reinstated': 'បានស្ដារគណនីឡើងវិញ', 'Payment refunded': 'បានសងប្រាក់', 'Invoice voided': 'បានលុបចោលវិក្កយបត្រ', 'Please describe the reason for cancelling.': 'សូមពណ៌នាមូលហេតុនៃការលុបចោល។', 'None of the selected plans can be deleted.': 'គ្មានគម្រោងណាដែលបានជ្រើសរើសអាចលុបបានទេ។',
  'Report exported': 'បានបញ្ចេញរបាយការណ៍', 'Export is not available in this browser.': 'ការបញ្ចេញមិនមានក្នុងកម្មវិធីរុករកនេះទេ។', 'You cannot disable your own account.': 'អ្នកមិនអាចបិទគណនីផ្ទាល់ខ្លួនបានទេ។', 'User activated': 'បានបើកដំណើរការអ្នកប្រើ', 'User disabled': 'បានបិទអ្នកប្រើ', 'None of the selected users can be deleted.': 'គ្មានអ្នកប្រើណាដែលបានជ្រើសរើសអាចលុបបានទេ។',
  'Permissions saved and applied.': 'បានរក្សាទុក និងអនុវត្តសិទ្ធិ។', 'None of the selected branches can be deleted. The primary branch, and branches still in use, are protected.': 'គ្មានសាខាណាដែលបានជ្រើសរើសអាចលុបបានទេ។ សាខាមេ និងសាខាដែលកំពុងប្រើត្រូវបានការពារ។',
  'None of the selected rooms can be deleted. Rooms with class sessions are protected.': 'គ្មានបន្ទប់ណាដែលបានជ្រើសរើសអាចលុបបានទេ។ បន្ទប់ដែលមានវគ្គថ្នាក់ត្រូវបានការពារ។', 'Rooms deleted': 'បានលុបបន្ទប់', 'At least one branch is required.': 'ត្រូវការយ៉ាងហោចណាស់សាខាមួយ។', 'Branch deleted': 'បានលុបសាខា', 'Room deleted': 'បានលុបបន្ទប់',
  'Branch opened': 'បានបើកសាខា', 'Branch closed': 'បានបិទសាខា', 'Room set to Maintenance': 'បានកំណត់បន្ទប់ទៅជាកំពុងថែទាំ', 'Room set to Active': 'បានកំណត់បន្ទប់ទៅជាសកម្ម', 'At least one plan must stay active.': 'ត្រូវមានគម្រោងសកម្មយ៉ាងហោចណាស់មួយ។', 'Plan turned on': 'បានបើកគម្រោង', 'Plan turned off': 'បានបិទគម្រោង',
  'This plan is in use and cannot be deleted.': 'គម្រោងនេះកំពុងប្រើ ហើយមិនអាចលុបបានទេ។', 'Plan deleted': 'បានលុបគម្រោង', 'Choose an entitlement or type a new name.': 'សូមជ្រើសរើសសិទ្ធិ ឬវាយឈ្មោះថ្មី។', 'Enter an entitlement name.': 'សូមបញ្ចូលឈ្មោះសិទ្ធិ។', 'Access entitlement removed': 'បានដកសិទ្ធិចូលប្រើ',
  'Checkout discount removed.': 'បានលុបការបញ្ចុះតម្លៃពេលទូទាត់។', 'Promo duplicated': 'បានចម្លងប្រូម៉ូសិន', 'Checkout discount duplicated': 'បានចម្លងការបញ្ចុះតម្លៃពេលទូទាត់', 'Checkout discount turned off': 'បានបិទការបញ្ចុះតម្លៃពេលទូទាត់', 'Promo turned off': 'បានបិទប្រូម៉ូសិន', 'Booking removed.': 'បានដកការកក់។',
  'Access entitlement updated': 'បានធ្វើបច្ចុប្បន្នភាពសិទ្ធិចូលប្រើ', 'Club hours updated': 'បានធ្វើបច្ចុប្បន្នភាពម៉ោងក្លឹប', 'Global and zone opening hours': 'ម៉ោងបើកសកល និងតាមតំបន់', 'Club hours saved.': 'បានរក្សាទុកម៉ោងក្លឹប។', 'Backup settings updated': 'បានធ្វើបច្ចុប្បន្នភាពការកំណត់ការបម្រុងទុក', 'Daily backup off': 'បិទការបម្រុងទុកប្រចាំថ្ងៃ',
  'Backup settings saved.': 'បានរក្សាទុកការកំណត់ការបម្រុងទុក។', 'Enter a valid email address.': 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។', 'Enter a valid phone number.': 'សូមបញ្ចូលលេខទូរសព្ទត្រឹមត្រូវ។', 'Profile updated': 'បានធ្វើបច្ចុប្បន្នភាពប្រវត្តិរូប', 'Profile saved.': 'បានរក្សាទុកប្រវត្តិរូប។',
  'Fill in all three password fields.': 'សូមបំពេញប្រអប់ពាក្យសម្ងាត់ទាំងបី។', 'Current password is incorrect.': 'ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវ។', 'New password must be at least 8 characters.': 'ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងហោចណាស់ ៨ តួអក្សរ។', 'New password must be different from the current one.': 'ពាក្យសម្ងាត់ថ្មីត្រូវខុសពីបច្ចុប្បន្ន។',
  'The new passwords do not match.': 'ពាក្យសម្ងាត់ថ្មីមិនត្រូវគ្នាទេ។', 'Password changed': 'បានប្ដូរពាក្យសម្ងាត់', 'Password updated.': 'បានធ្វើបច្ចុប្បន្នភាពពាក្យសម្ងាត់។', 'Enter your username and password.': 'សូមបញ្ចូលឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់។', 'Incorrect username or password.': 'ឈ្មោះអ្នកប្រើ ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ។',
  'This account is disabled. Please contact an Admin.': 'គណនីនេះត្រូវបានបិទ។ សូមទាក់ទង Admin។', 'User ID must be 3–24 characters: letters, numbers, dot, dash or underscore.': 'លេខសម្គាល់អ្នកប្រើត្រូវមាន ៣–២៤ តួអក្សរ៖ អក្សរ លេខ ចុច ដក ឬសញ្ញាក្រោម។', 'That User ID is already taken.': 'លេខសម្គាល់អ្នកប្រើនោះត្រូវបានប្រើរួចហើយ។',
  'Enter an email address or a phone number.': 'សូមបញ្ចូលអ៊ីមែល ឬលេខទូរសព្ទ។', 'Enter a valid phone number (8–16 digits).': 'សូមបញ្ចូលលេខទូរសព្ទត្រឹមត្រូវ (៨–១៦ ខ្ទង់)។', 'That email is already in use.': 'អ៊ីមែលនោះត្រូវបានប្រើរួចហើយ។', 'That phone number is already in use.': 'លេខទូរសព្ទនោះត្រូវបានប្រើរួចហើយ។',
  'Password must be at least 8 characters.': 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៨ តួអក្សរ។', 'Password needs at least one letter and one number.': 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់អក្សរមួយ និងលេខមួយ។', 'Passwords do not match.': 'ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ។', 'Choose a role.': 'សូមជ្រើសរើសតួនាទី។', 'Choose a valid branch.': 'សូមជ្រើសរើសសាខាត្រឹមត្រូវ។',
  'User updated': 'បានធ្វើបច្ចុប្បន្នភាពអ្នកប្រើ', 'User created': 'បានបង្កើតអ្នកប្រើ', 'Enter a valid email or Telegram username (@username).': 'សូមបញ្ចូលអ៊ីមែល ឬឈ្មោះ Telegram ត្រឹមត្រូវ (@username)។', 'Member updated': 'បានធ្វើបច្ចុប្បន្នភាពសមាជិក', 'Member updated.': 'បានធ្វើបច្ចុប្បន្នភាពសមាជិក។',
  'Enter the dependent’s name.': 'សូមបញ្ចូលឈ្មោះអ្នកអាស្រ័យ។', 'Choose the new expiry date.': 'សូមជ្រើសរើសថ្ងៃផុតកំណត់ថ្មី។', 'Please add a reason.': 'សូមបន្ថែមមូលហេតុ។', 'Expiry date changed': 'បានប្ដូរថ្ងៃផុតកំណត់', 'Account suspended': 'បានផ្អាកគណនី', 'Enter the number of days.': 'សូមបញ្ចូលចំនួនថ្ងៃ។',
  'Start date cannot be in the past.': 'ថ្ងៃចាប់ផ្ដើមមិនអាចនៅអតីតកាលបានទេ។', 'Member frozen': 'បានផ្អាកសមាជិក', 'This session is cancelled.': 'វគ្គនេះត្រូវបានលុបចោល។', 'Enter a class name.': 'សូមបញ្ចូលឈ្មោះថ្នាក់។', 'Pick a date.': 'សូមជ្រើសរើសកាលបរិច្ឆេទ។', 'End time must be after the start time.': 'ម៉ោងបញ្ចប់ត្រូវនៅក្រោយម៉ោងចាប់ផ្ដើម។',
  'Enter a capacity of at least 1.': 'សូមបញ្ចូលចំណុះយ៉ាងហោចណាស់ ១។', 'End date must be on or after the start date.': 'ថ្ងៃបញ្ចប់ត្រូវស្មើ ឬនៅក្រោយថ្ងៃចាប់ផ្ដើម។', 'That range creates too many sessions. Shorten it.': 'ចន្លោះនោះបង្កើតវគ្គច្រើនពេក។ សូមកាត់បន្ថយ។', 'Pick at least one eligible plan.': 'សូមជ្រើសរើសគម្រោងដែលមានសិទ្ធិយ៉ាងហោចណាស់មួយ។',
  'Pick the days to repeat on.': 'សូមជ្រើសរើសថ្ងៃដែលត្រូវធ្វើម្ដងទៀត។', 'No dates match the repeat days.': 'គ្មានកាលបរិច្ឆេទត្រូវនឹងថ្ងៃធ្វើម្ដងទៀតទេ។', 'Resolve the scheduling conflict first.': 'សូមដោះស្រាយការជាន់ម៉ោងជាមុន។', 'This class no longer exists.': 'ថ្នាក់នេះលែងមានទៀតហើយ។', 'No changes to save.': 'គ្មានការផ្លាស់ប្ដូរដើម្បីរក្សាទុកទេ។',
  'Class created': 'បានបង្កើតថ្នាក់', 'New class scheduled': 'បានកំណត់ពេលថ្នាក់ថ្មី', 'Add a short note for the audit trail.': 'សូមបន្ថែមកំណត់ចំណាំខ្លីសម្រាប់កំណត់ត្រាសវនកម្ម។', 'Access override': 'ការបដិសេធសិទ្ធិចូលប្រើ', 'Access added': 'បានបន្ថែមសិទ្ធិចូលប្រើ', 'Club name is required.': 'សូមបញ្ចូលឈ្មោះក្លឹប។', 'Club details updated': 'បានធ្វើបច្ចុប្បន្នភាពព័ត៌មានក្លឹប',
  'Branch name is required.': 'សូមបញ្ចូលឈ្មោះសាខា។', 'City / address is required.': 'សូមបញ្ចូលទីក្រុង / អាសយដ្ឋាន។', 'Enter opening and closing times.': 'សូមបញ្ចូលម៉ោងបើក និងបិទ។', 'Closing time must be after opening time.': 'ម៉ោងបិទត្រូវនៅក្រោយម៉ោងបើក។', 'Enter a name for each room, or remove the empty row.': 'សូមបញ្ចូលឈ្មោះសម្រាប់បន្ទប់នីមួយៗ ឬលុបជួរទទេ។',
  'Branch details updated': 'បានធ្វើបច្ចុប្បន្នភាពព័ត៌មានសាខា', 'Rooms added': 'បានបន្ថែមបន្ទប់', 'Branch added': 'បានបន្ថែមសាខា', 'Room name is required.': 'សូមបញ្ចូលឈ្មោះបន្ទប់។', 'That room already exists in this branch.': 'បន្ទប់នោះមានរួចហើយក្នុងសាខានេះ។', 'Max capacity must be a whole number of at least 1, or turn on Unlimited.': 'ចំណុះអតិបរមាត្រូវជាចំនួនគត់យ៉ាងហោចណាស់ ១ ឬបើក Unlimited។',
  'Room updated': 'បានធ្វើបច្ចុប្បន្នភាពបន្ទប់', 'Room added': 'បានបន្ថែមបន្ទប់', 'Plan name must be at least 2 characters.': 'ឈ្មោះគម្រោងត្រូវមានយ៉ាងហោចណាស់ ២ តួអក្សរ។', 'Prices must be greater than zero.': 'តម្លៃត្រូវធំជាងសូន្យ។', 'Yearly price should not exceed 12× monthly.': 'តម្លៃប្រចាំឆ្នាំមិនគួរលើស ១២× តម្លៃប្រចាំខែទេ។',
  'Max freeze must be at least 1 day.': 'ការផ្អាកអតិបរមាត្រូវមានយ៉ាងហោចណាស់ ១ ថ្ងៃ។', 'Joining fee cannot be negative.': 'ថ្លៃចូលរួមមិនអាចអវិជ្ជមានបានទេ។', 'Duration must be at least 1 day.': 'រយៈពេលត្រូវមានយ៉ាងហោចណាស់ ១ ថ្ងៃ។', 'Enter how many family seats the plan allows.': 'សូមបញ្ចូលចំនួនកៅអីគ្រួសារដែលគម្រោងអនុញ្ញាត។',
  'Type a name for the new entitlement, or pick one from the list.': 'សូមវាយឈ្មោះសិទ្ធិថ្មី ឬជ្រើសរើសពីបញ្ជី។', 'Plan created': 'បានបង្កើតគម្រោង', 'Plan updated': 'បានធ្វើបច្ចុប្បន្នភាពគម្រោង', 'Enter a percentage from 0 to 100.': 'សូមបញ្ចូលភាគរយពី ០ ដល់ ១០០។', 'Front Desk discount cap changed': 'បានប្ដូរកម្រិតបញ្ចុះតម្លៃរបស់ផ្នែកទទួលភ្ញៀវ',
  'Discount value must be greater than zero.': 'តម្លៃបញ្ចុះត្រូវធំជាងសូន្យ។', 'Percent cannot exceed 100.': 'ភាគរយមិនអាចលើស ១០០ បានទេ។', 'Enter a category name.': 'សូមបញ្ចូលឈ្មោះប្រភេទ។', 'That category already exists.': 'ប្រភេទនោះមានរួចហើយ។', 'Name and code are required.': 'ត្រូវការឈ្មោះ និងកូដ។', 'That promo code already exists.': 'កូដប្រូម៉ូសិននោះមានរួចហើយ។',
  'Usage limit must be a whole number of at least 1.': 'ដែនកំណត់ការប្រើត្រូវជាចំនួនគត់យ៉ាងហោចណាស់ ១។', 'Payment recorded': 'បានកត់ត្រាការទូទាត់', 'Promo created': 'បានបង្កើតប្រូម៉ូសិន', 'Attendance marked': 'បានសម្គាល់វត្តមាន', 'Freeze approved': 'បានអនុម័តការផ្អាក', 'Member onboarded': 'បានចុះឈ្មោះសមាជិក'
});
I18N.pat([
  [/^Signed in as (.+)$/, (m, n) => 'បានចូលជា ' + n],
  [/^Restored (.+)$/, (m, n) => 'បានស្ដារ ' + n],
  [/^Exported (.+)$/, (m, n) => 'បានបញ្ចេញ ' + n],
  [/^Excel report downloaded: (.+)$/, (m, n) => 'បានទាញយករបាយការណ៍ Excel៖ ' + n],
  [/^Shift report to Excel · (.+)$/, (m, n) => 'របាយការណ៍វេនទៅ Excel · ' + n],
  [/^Entitlement added: (.+)$/, (m, n) => 'បានបន្ថែមសិទ្ធិ៖ ' + n],
  [/^Entitlement removed: (.+)$/, (m, n) => 'បានដកសិទ្ធិ៖ ' + n],
  [/^Category added: (.+)$/, (m, n) => 'បានបន្ថែមប្រភេទ៖ ' + n],
  [/^Checkout discount category added: (.+)$/, (m, n) => 'បានបន្ថែមប្រភេទបញ្ចុះតម្លៃពេលទូទាត់៖ ' + n],
  [/^Checkout discount removed: (.+)$/, (m, n) => 'បានលុបការបញ្ចុះតម្លៃពេលទូទាត់៖ ' + n],
  [/^Checkout discount live: (.+)$/, (m, n) => 'ការបញ្ចុះតម្លៃពេលទូទាត់ដំណើរការ៖ ' + n],
  [/^Checkout discount updated: (.+)$/, (m, n) => 'បានធ្វើបច្ចុប្បន្នភាពការបញ្ចុះតម្លៃពេលទូទាត់៖ ' + n],
  [/^Checkout discount added: (.+)$/, (m, n) => 'បានបន្ថែមការបញ្ចុះតម្លៃពេលទូទាត់៖ ' + n],
  [/^Promo deleted: (.+)$/, (m, n) => 'បានលុបប្រូម៉ូសិន៖ ' + n],
  [/^Front Desk cap saved: (.+)$/, (m, n) => 'បានរក្សាទុកកម្រិតរបស់ផ្នែកទទួលភ្ញៀវ៖ ' + n],
  [/^Pick an active coach for (.+)\.$/, (m, n) => 'សូមជ្រើសរើសគ្រូបង្វឹកសកម្មសម្រាប់ ' + n + '។'],
  [/^Pick a room in (.+)\.$/, (m, n) => 'សូមជ្រើសរើសបន្ទប់ក្នុង ' + n + '។'],
  [/^Enter a limit for (.+)\.$/, (m, n) => 'សូមបញ្ចូលដែនកំណត់សម្រាប់ ' + n + '។'],
  [/^Two rooms are named "(.+)"\.?.*$/, (m, n) => 'បន្ទប់ពីរមានឈ្មោះ "' + n + '"។ សូមប្រើឈ្មោះផ្សេងគ្នា។'],
  [/^Capacity for "(.+)" (.+)$/, (m, n, r) => 'ចំណុះសម្រាប់ "' + n + '" ' + r],
  [/^Now viewing as (.+)\.$/, (m, n) => 'កំពុងមើលជា ' + n + '។'],
  [/^(.+) booked into (.+) \((\d+)\/(\d+)\)\.$/, (m, a, b, c, d) => a + ' បានកក់ចូល ' + b + ' (' + c + '/' + d + ')។'],
  [/^Only (\d+) spots? left in (.+)\.$/, (m, n, c) => 'នៅសល់តែ ' + n + ' កន្លែងក្នុង ' + c + '។'],
  [/^(.+) is cancelled\.$/, (m, c) => c + ' ត្រូវបានលុបចោល។'],
  [/^(.+) is full \((\d+)\/(\d+)\)\.$/, (m, c, a, b) => c + ' ពេញហើយ (' + a + '/' + b + ')។'],
  [/^(.+) turned off\.$/, (m, c) => 'បានបិទ ' + c + '។'],
  [/^(.+): (present|no-show)\.$/, (m, n, s) => n + ' ៖ ' + (s === 'present' ? 'មានវត្តមាន' : 'អវត្តមាន') + '។'],
  [/^(.+) unlinked from (.+)’s family plan\.$/, (m, d, h) => d + ' ត្រូវបានផ្ដាច់ពីគម្រោងគ្រួសាររបស់ ' + h + '។'],
  [/^(.+) is ACTIVE again\.$/, (m, n) => n + ' សកម្មម្ដងទៀត។'],
  [/^(.+) allows (\d+) dependents?\.$/, (m, p, n) => p + ' អនុញ្ញាតអ្នកអាស្រ័យ ' + n + ' នាក់។'],
  [/^(.+) added \((\d+)\/(\d+)\) — card (.+) issued\.$/, (m, n, a, b, c) => 'បានបន្ថែម ' + n + ' (' + a + '/' + b + ') — បានចេញកាត ' + c + '។'],
  [/^(.+) allows at most (\d+) days? \((.+) requested\)\.$/, (m, p, n, d) => p + ' អនុញ្ញាតអតិបរមា ' + n + ' ថ្ងៃ (បានស្នើ ' + d + ')។'],
  [/^Only (\d+) spots? left \((\d+)\/(\d+)\)\. Booking blocked\.$/, (m, n, a, b) => 'នៅសល់តែ ' + n + ' កន្លែង (' + a + '/' + b + ')។ ការកក់ត្រូវបានរារាំង។'],
  [/^(.+) is restricted for (.+) — redirected to (.+)\.$/, (m, t, r, d) => t + ' ត្រូវបានដាក់កម្រិតសម្រាប់ ' + r + ' — បានបញ្ជូនទៅ ' + d + '។'],
  [/^Daily at (.+)$/, (m, t) => 'ប្រចាំថ្ងៃនៅម៉ោង ' + t],
  [/^Renewed on (.+)$/, (m, d) => 'បានបន្តនៅ ' + d],
  [/^Joined on (.+)$/, (m, d) => 'បានចូលរួមនៅ ' + d],
  [/^Booking cancelled: (.+)$/, (m, d) => 'បានលុបចោលការកក់៖ ' + d],
  [/^Override: (.+)$/, (m, d) => 'ការបដិសេធ៖ ' + d],
  [/^Members pay (.+)$/, (m, d) => 'សមាជិកបង់ ' + d],
  [/^Plan limit reached for (.+)$/, (m, d) => 'ដល់ដែនកំណត់គម្រោងសម្រាប់ ' + d],
  [/^Increase limit for (.+)$/, (m, d) => 'បង្កើនដែនកំណត់សម្រាប់ ' + d],
  [/^Approve freeze (.+)$/, (m, d) => 'អនុម័តការផ្អាក ' + d],
  [/^Reject freeze (.+)$/, (m, d) => 'បដិសេធការផ្អាក ' + d],
  [/^Duplicate (.+)$/, (m, d) => 'ចម្លង ' + d],
  [/^Cannot delete: (.+)$/, (m, d) => 'មិនអាចលុបបានទេ៖ ' + d],
  [/^Draft for (.+)$/, (m, d) => 'សេចក្ដីព្រាងសម្រាប់ ' + d],
]);

I18N.add({
  'ID number should be 4–20 letters, digits, spaces or dashes.': 'លេខអត្តសញ្ញាណត្រូវមាន ៤–២០ អក្សរ លេខ ដកឃ្លា ឬសញ្ញាដក។',
  'A request is already pending for this member.': 'មានសំណើកំពុងរង់ចាំសម្រាប់សមាជិកនេះរួចហើយ។',
  'A branch with that name already exists.': 'មានសាខាដែលមានឈ្មោះនោះរួចហើយ។',
  'A plan with that name already exists.': 'មានគម្រោងដែលមានឈ្មោះនោះរួចហើយ។',
  'Yearly price should not exceed 12× monthly.': 'តម្លៃប្រចាំឆ្នាំមិនគួរលើស ១២× តម្លៃប្រចាំខែទេ។',
  'A family on this plan already has more members than that. Remove them first or allow more seats.': 'គ្រួសារមួយនៅលើគម្រោងនេះមានសមាជិកច្រើនជាងនោះរួចហើយ។ សូមដកពួកគេជាមុន ឬអនុញ្ញាតកៅអីបន្ថែម។',
  'A checkout discount with that name already exists.': 'មានការបញ្ចុះតម្លៃពេលទូទាត់ដែលមានឈ្មោះនោះរួចហើយ។',
  'Only Admin can change permissions.': 'មានតែ Admin ប៉ុណ្ណោះដែលអាចប្ដូរសិទ្ធិ។',
  'No branches match your filters.': 'គ្មានសាខាត្រូវនឹងតម្រងរបស់អ្នកទេ។', 'No branches yet.': 'មិនទាន់មានសាខាទេ។',
  'Onboard members & take checkout payment (KHQR / Cash / Card)': 'ចុះឈ្មោះសមាជិក និងទទួលការទូទាត់ (KHQR / សាច់ប្រាក់ / កាត)',
  'Apply external / checkout discount (capped)': 'អនុវត្តការបញ្ចុះតម្លៃខាងក្រៅ / ពេលទូទាត់ (មានកម្រិត)', 'Import members from Excel': 'នាំចូលសមាជិកពី Excel', 'Refund a customer payment': 'សងប្រាក់ការទូទាត់របស់អតិថិជន',
  'Override member status (extend expiry, suspend / reinstate)': 'បដិសេធស្ថានភាពសមាជិក (បន្តថ្ងៃផុតកំណត់ ផ្អាក / ស្ដារ)', 'Self-service card check-in / out': 'ស្កេនកាតចូល / ចេញដោយខ្លួនឯង', 'View live card monitor & INSIDE roster': 'មើលម៉ូនីទ័រកាតផ្ទាល់ និងបញ្ជីអ្នកនៅខាងក្នុង',
  'Staff override of denied card entries': 'បុគ្គលិកបដិសេធការចូលកាតដែលត្រូវបានហាម', 'Manage staff users (list, create, edit, delete)': 'គ្រប់គ្រងអ្នកប្រើបុគ្គលិក (បញ្ជី បង្កើត កែ លុប)', 'Manage club, branches & rooms': 'គ្រប់គ្រងក្លឹប សាខា និងបន្ទប់',
  'Create / edit plan-specific promos': 'បង្កើត / កែប្រូម៉ូសិនសម្រាប់គម្រោងជាក់លាក់', 'View daily shift receipts': 'មើលបង្កាន់ដៃវេនប្រចាំថ្ងៃ', 'View all receipts & executive income': 'មើលបង្កាន់ដៃទាំងអស់ និងចំណូលអ្នកគ្រប់គ្រង', 'Create, cancel & substitute classes': 'បង្កើត លុបចោល និងជំនួសថ្នាក់',
  'Book members into classes / courts': 'កក់សមាជិកចូលថ្នាក់ / ទីលាន', 'View rosters & capacity': 'មើលបញ្ជីឈ្មោះ និងចំណុះ'
});
I18N.pat([
  [/^Plan: (.+)$/, (m, d) => 'គម្រោង៖ ' + d], [/^Status: (.+)$/, (m, d) => 'ស្ថានភាព៖ ' + d], [/^Expires: (.+)$/, (m, d) => 'ផុតកំណត់៖ ' + d], [/^Expired: (.+)$/, (m, d) => 'បានផុតកំណត់៖ ' + d], [/^Phone: (.+)$/, (m, d) => 'ទូរសព្ទ៖ ' + d],
  [/^Requires (.+)$/, (m, d) => 'ត្រូវការ ' + d]
]);
I18N.pat([[/^(\d+) member\(s\) are on this plan$/, (m, n) => 'មានសមាជិក ' + n + ' នាក់នៅលើគម្រោងនេះ']]);

I18N.add({
  'Plan': 'គម្រោង', 'Membership': 'សមាជិកភាព', 'Visits this month': 'ការមកក្នុងខែនេះ', 'Total paid': 'សរុបដែលបានបង់', 'Upcoming classes': 'ថ្នាក់ខាងមុខ', 'Membership details': 'ព័ត៌មានសមាជិកភាព', 'Class bookings': 'ការកក់ថ្នាក់', 'Freeze history': 'ប្រវត្តិការផ្អាក', 'Recent activity': 'សកម្មភាពថ្មីៗ',
  'Member ID': 'លេខសម្គាល់សមាជិក', 'Card': 'កាត', 'Branch': 'សាខា', 'Member since': 'ជាសមាជិកតាំងពី', 'Expires': 'ផុតកំណត់', 'Plan price': 'តម្លៃគម្រោង', 'Last payment': 'ការបង់ប្រាក់ចុងក្រោយ', 'Presence': 'វត្តមាន', 'Denied taps': 'ការស្កេនត្រូវបានបដិសេធ', 'Inside now': 'នៅខាងក្នុងឥឡូវនេះ', 'Outside': 'នៅខាងក្រៅ',
  'Recent': 'ថ្មីៗ', 'Booked': 'បានកក់', 'Checked in': 'បានចូល', 'Checked out': 'បានចាកចេញ', 'Entry denied': 'ការចូលត្រូវបានបដិសេធ', 'No upcoming classes.': 'គ្មានថ្នាក់ខាងមុខទេ។', 'No activity yet.': 'មិនទាន់មានសកម្មភាពទេ។', 'No visits yet': 'មិនទាន់មានការមកទេ', 'No payment yet': 'មិនទាន់មានការបង់ប្រាក់ទេ', 'No personal card': 'គ្មានកាតផ្ទាល់ខ្លួន',
  'Approved': 'បានអនុម័ត', 'Pending': 'កំពុងរង់ចាំ', 'Rejected': 'បានបដិសេធ', 'Present': 'មានវត្តមាន', 'No-show': 'អវត្តមាន', 'Not marked': 'មិនទាន់សម្គាល់'
});
I18N.pat([
  [/^Last visit (.+)$/, (m, d) => 'មកចុងក្រោយ ' + d], [/^(\d+) invoices?$/, (m, n) => n + ' វិក្កយបត្រ'], [/^(\d+) past bookings?$/, (m, n) => 'ការកក់កន្លងមក ' + n], [/^(\d+) upcoming$/, (m, n) => n + ' ខាងមុខ'], [/^latest (\d+)$/, (m, n) => 'ចុងក្រោយ ' + n],
  [/^(\d+) requests?$/, (m, n) => n + ' សំណើ'], [/^(.+) · by (.+)$/, (m, a, b) => a + ' · ដោយ ' + b], [/^by (.+)$/, (m, b) => 'ដោយ ' + b], [/^Attended (.+)$/, (m, c) => 'បានចូលរួម ' + c], [/^No-show · (.+)$/, (m, c) => 'អវត្តមាន · ' + c],
  [/^Freeze (approved|pending|rejected) · (\d+) days$/, (m, s, n) => 'ការផ្អាក' + ({ approved: 'បានអនុម័ត', pending: 'កំពុងរង់ចាំ', rejected: 'បានបដិសេធ' })[s] + ' · ' + n + ' ថ្ងៃ'],
  [/^New membership · (.+)$/, (m, d) => 'សមាជិកភាពថ្មី · ' + d], [/^Renewal · (.+)$/, (m, d) => 'ការបន្ត · ' + d], [/^(\$[\d,.]+) \/ (year|month)$/, (m, p, u) => p + ' / ' + (u === 'year' ? 'ឆ្នាំ' : 'ខែ')],
  [/^(\d+) yr(?: (\d+) mo)?$/, (m, y, mo) => y + ' ឆ្នាំ' + (mo ? ' ' + mo + ' ខែ' : '')], [/^(\d+) mo$/, (m, n) => n + ' ខែ'], [/^(\d+) days left$/, (m, n) => 'នៅសល់ ' + n + ' ថ្ងៃ'], [/^Frozen until (.+)$/, (m, d) => 'ផ្អាករហូតដល់ ' + d]
]);

I18N.add({
  'Profile': 'ប្រវត្តិរូប', 'Family': 'គ្រួសារ', 'Bookings': 'ការកក់', 'Billing': 'ការចេញវិក្កយបត្រ', 'Complete the profile': 'បំពេញប្រវត្តិរូប', 'About': 'អំពី', 'Contact & ID': 'ទំនាក់ទំនង និងអត្តសញ្ញាណ', 'Contact &amp; ID': 'ទំនាក់ទំនង និងអត្តសញ្ញាណ',
  'Photo uploaded': 'បានបញ្ចូលរូបថត', 'Phone number added': 'បានបន្ថែមលេខទូរសព្ទ', 'Email or Telegram added': 'បានបន្ថែមអ៊ីមែល ឬ Telegram', 'ID number added': 'បានបន្ថែមលេខអត្តសញ្ញាណ', 'Membership card issued': 'បានចេញកាតសមាជិក',
  'Price': 'តម្លៃ', 'Joined': 'ចូលរួម', 'Visits this month': 'ការមកក្នុងខែនេះ', 'Last visit': 'ការមកចុងក្រោយ', 'Total paid': 'សរុបដែលបានបង់', 'Main member': 'សមាជិកមេ', 'Renew / change plan': 'បន្ត / ប្ដូរគម្រោង', 'No freeze requests yet.': 'មិនទាន់មានសំណើផ្អាកទេ។'
});
I18N.pat([[/^(\d+) of (\d+) steps done$/, (m, a, b) => 'បានបញ្ចប់ ' + a + ' ក្នុងចំណោម ' + b + ' ជំហាន'], [/^Dependent · (.+)$/, (m, r) => 'អ្នកអាស្រ័យ · ' + r], [/^Joined (.+)$/, (m, d) => 'ចូលរួម ' + d]]);

I18N.add({
  'Upload a profile photo': 'បញ្ចូលរូបថតប្រវត្តិរូប', 'Add a phone number': 'បន្ថែមលេខទូរសព្ទ', 'Add email or Telegram': 'បន្ថែមអ៊ីមែល ឬ Telegram', 'Add an ID number': 'បន្ថែមលេខអត្តសញ្ញាណ', 'Issue a membership card': 'ចេញកាតសមាជិក',
  'Activity stream': 'ស្ទ្រីមសកម្មភាព', 'All activity': 'សកម្មភាពទាំងអស់', 'Check-ins': 'ការចូល', 'Payments': 'ការទូទាត់', 'Classes': 'ថ្នាក់', 'Freezes': 'ការផ្អាក', 'Edit profile': 'កែប្រវត្តិរូប', 'Show less': 'បង្ហាញតិចជាងនេះ', 'Download activity': 'ទាញយកសកម្មភាព', 'Filter activity': 'ត្រងសកម្មភាព', 'Activity downloaded.': 'បានទាញយកសកម្មភាព។',
  'Price': 'តម្លៃ', 'Main member': 'សមាជិកមេ'
});
I18N.pat([[/^Show (\d+) more$/, (m, n) => 'បង្ហាញបន្ថែម ' + n], [/^(\d+) min ago$/, (m, n) => 'កាលពី ' + n + ' នាទីមុន'], [/^(\d+)h ago$/, (m, n) => 'កាលពី ' + n + ' ម៉ោងមុន']]);
I18N.pat([[/^(\d+) h ago$/, (m, n) => 'កាលពី ' + n + ' ម៉ោងមុន'], [/^(\d+) d ago$/, (m, n) => 'កាលពី ' + n + ' ថ្ងៃមុន']]);

I18N.add({ 'Search activity': 'ស្វែងរកសកម្មភាព', 'Check-in': 'ការចូល', 'Payment': 'ការទូទាត់', 'Class': 'ថ្នាក់', 'Freeze': 'ការផ្អាក', 'When': 'ពេលណា', 'Type': 'ប្រភេទ', 'Event': 'ព្រឹត្តិការណ៍', 'Detail': 'ព័ត៌មានលម្អិត', 'No activity matches your search.': 'គ្មានសកម្មភាពត្រូវនឹងការស្វែងរករបស់អ្នកទេ។' });

I18N.add({ 'Family members': 'សមាជិកគ្រួសារ', 'Family seats': 'កៅអីគ្រួសារ', 'Search people': 'ស្វែងរកមនុស្ស', 'Main': 'មេ', '(this profile)': '(ប្រវត្តិរូបនេះ)', 'View': 'មើល', 'Remove': 'ដកចេញ', 'Active': 'សកម្ម', 'Frozen': 'ត្រូវបានផ្អាក', 'Expired': 'ផុតកំណត់', 'Add dependent': 'បន្ថែមអ្នកអាស្រ័យ', 'Dependent name': 'ឈ្មោះអ្នកអាស្រ័យ', 'No personal card': 'គ្មានកាតផ្ទាល់ខ្លួន', 'No phone': 'គ្មានលេខទូរសព្ទ', 'No family members match your search.': 'គ្មានសមាជិកគ្រួសារត្រូវនឹងការស្វែងរកទេ។', 'Inside now': 'នៅខាងក្នុងឥឡូវនេះ' });
I18N.pat([[/^People sharing the (.+) membership of (.+)$/, (m, p, n) => 'អ្នកចែករំលែកសមាជិកភាព ' + p + ' របស់ ' + n], [/^(.+) is an individual plan \u2014 no family seats\.$/, (m, p) => p + ' ជាគម្រោងបុគ្គល — គ្មានកៅអីគ្រួសារទេ។'], [/^Main member \u00b7 (.+)$/, (m, r) => 'សមាជិកមេ · ' + r]]);
I18N.add({ 'Search by name, relation or card': 'ស្វែងរកតាមឈ្មោះ ទំនាក់ទំនង ឬកាត', 'Clear search': 'សម្អាតការស្វែងរក' });
I18N.add({ 'Edit': 'កែ', 'Cancel': 'បោះបង់', 'Name': 'ឈ្មោះ', 'Phone': 'ទូរសព្ទ', 'Email': 'អ៊ីមែល', 'Telegram': 'Telegram', 'ID number': 'លេខអត្តសញ្ញាណ', 'Not added': 'មិនទាន់បន្ថែម' });
I18N.add({ 'Search class, room or coach': 'ស្វែងរកថ្នាក់ បន្ទប់ ឬគ្រូបង្វឹក', 'All bookings': 'ការកក់ទាំងអស់', 'Cancelled': 'បានលុបចោល', 'Class': 'ថ្នាក់', 'Date': 'កាលបរិច្ឆេទ', 'Room': 'បន្ទប់', 'Coach': 'គ្រូបង្វឹក', 'Status': 'ស្ថានភាព', 'No bookings match your search.': 'គ្មានការកក់ត្រូវនឹងការស្វែងរកទេ។', 'No class bookings yet.': 'មិនទាន់មានការកក់ថ្នាក់ទេ។', 'Filter bookings': 'ត្រងការកក់', 'Search bookings': 'ស្វែងរកការកក់' });
I18N.add({ 'Card': 'កាត' });
I18N.add({ 'Search invoice, plan or method': 'ស្វែងរកវិក្កយបត្រ គម្រោង ឬវិធីបង់ប្រាក់', 'All invoices': 'វិក្កយបត្រទាំងអស់', 'Paid': 'បានបង់', 'Refunded': 'បានសងប្រាក់', 'Void': 'បានលុបចោល', 'No invoices match your search.': 'គ្មានវិក្កយបត្រត្រូវនឹងការស្វែងរកទេ។', 'Invoices & receipts': 'វិក្កយបត្រ និងបង្កាន់ដៃ', 'Invoices &amp; receipts': 'វិក្កយបត្រ និងបង្កាន់ដៃ', 'Membership cards': 'កាតសមាជិក', 'Invoice': 'វិក្កយបត្រ', 'Description': 'ការពិពណ៌នា', 'Method': 'វិធីសាស្ត្រ', 'Amount': 'ចំនួនទឹកប្រាក់', 'Search invoices': 'ស្វែងរកវិក្កយបត្រ', 'Filter invoices': 'ត្រងវិក្កយបត្រ' });
I18N.pat([[/^(\d+) cards? on this membership \u2014 tap or scan at the gate$/, (m, n) => n + ' កាតលើសមាជិកភាពនេះ — ប៉ះ ឬស្កេននៅច្រក'], [/^Renewal: (.+)$/, (m, p) => 'ការបន្ត៖ ' + p]]);
I18N.add({ 'Edit profile': 'កែប្រវត្តិរូប', 'Personal details': 'ព័ត៌មានផ្ទាល់ខ្លួន', 'Contact': 'ទំនាក់ទំនង', 'Identity': 'អត្តសញ្ញាណ', 'Full name *': 'ឈ្មោះពេញ *', 'Email or Telegram': 'អ៊ីមែល ឬ Telegram', 'ID number': 'លេខអត្តសញ្ញាណ', 'Save changes': 'រក្សាទុកការផ្លាស់ប្ដូរ', '4–20 letters, digits, spaces or dashes.': '៤–២០ អក្សរ លេខ ដកឃ្លា ឬសញ្ញាដក។', 'National ID or passport': 'អត្តសញ្ញាណប័ណ្ណ ឬលិខិតឆ្លងដែន', 'Name is required.': 'សូមបញ្ចូលឈ្មោះ។' });
I18N.add({ 'Update the photo and contact details.': 'ធ្វើបច្ចុប្បន្នភាពរូបថត និងព័ត៌មានទំនាក់ទំនង។', 'First name *': 'នាមត្រកូល *', 'Last name': 'នាមខ្លួន', 'Member ID': 'លេខសម្គាល់សមាជិក', 'Plan': 'គម្រោង', 'Upload photo': 'បញ្ចូលរូបថត', 'Remove photo': 'ដកចេញរូបថត', 'Change photo': 'ប្ដូររូបថត' });
