export interface QuizQuestion {
  questionKa: string;
  choicesKa: string[];
  correctIndex: number;
}

export interface Landmark {
  nameKa: string;
  image: string;
  shortDescKa: string;
}

export interface Country {
  id: string;
  nameKa: string;
  nameEn: string;
  capitalKa: string;
  capitalEn: string;
  flag: string;
  continentId: string;
  continentKa: string;
  funFactKa: string;
  landmarks: Landmark[]; // Expanded to 2 or 3 landmarks
  localFoodKa: string;
  foodImage: string;
  wikipediaUrl: string;
  quiz: QuizQuestion[]; // Added 2-3 interactive verification questions
  dilemmas: {
    questionKa: string;
    choices: {
      textKa: string;
      countryId: string;
    }[];
  }[];
}

export interface Continent {
  id: string;
  nameKa: string;
  nameEn: string;
  color: string;
  emoji: string;
  descriptionKa: string;
}

export const CONTINENTS: Record<string, Continent> = {
  europe: {
    id: "europe",
    nameKa: "ევროპა",
    nameEn: "Europe",
    color: "bg-blue-100 border-blue-300 text-blue-700 hover:bg-blue-200 active:bg-blue-300",
    emoji: "🏰",
    descriptionKa: "უძველესი კოშკების, ზღაპრული სასახლეებისა და უგემრიელესი შოკოლადების მხარე!",
  },
  asia: {
    id: "asia",
    nameKa: "აზია",
    nameEn: "Asia",
    color: "bg-amber-100 border-amber-300 text-amber-700 hover:bg-amber-200 active:bg-amber-300",
    emoji: "🍣",
    descriptionKa: "გიგანტური პანდების, სწრაფი მატარებლებისა და საკურას ყვავილების სამყარო!",
  },
  africa: {
    id: "africa",
    nameKa: "აფრიკა",
    nameEn: "Africa",
    color: "bg-emerald-100 border-emerald-300 text-emerald-700 hover:bg-emerald-200 active:bg-emerald-300",
    emoji: "🦁",
    descriptionKa: "ველური საფარის, ჟირაფების, მხიარული მაიმუნებისა და ცხელი უდაბნოების მხარე!",
  },
  northamerica: {
    id: "northamerica",
    nameKa: "ჩრდილოეთ ამერიკა",
    nameEn: "North America",
    color: "bg-purple-100 border-purple-300 text-purple-700 hover:bg-purple-200 active:bg-purple-300",
    emoji: "🗽",
    descriptionKa: "უზარმაზარი ნაძვის ტყეების, დიდი ტბებისა და მხიარული გასართობი პარკების კონტინენტი!",
  },
  southamerica: {
    id: "southamerica",
    nameKa: "სამხრეთ ამერიკა",
    nameEn: "South America",
    color: "bg-rose-100 border-rose-300 text-rose-700 hover:bg-rose-200 active:bg-rose-300",
    emoji: "🦜",
    descriptionKa: "მწვანე ჯუნგლების, მოლაპარაკე თუთიყუშებისა და დიდი ფეხბურთის სამშობლო!",
  },
  australia: {
    id: "australia",
    nameKa: "ავსტრალია",
    nameEn: "Australia & Oceania",
    color: "bg-teal-100 border-teal-300 text-teal-700 hover:bg-teal-200 active:bg-teal-300",
    emoji: "🦘",
    descriptionKa: "საოცარი კენგურუების, ფუნთუშა კოალებისა და თბილი ოკეანის კუნძული!",
  },
};

export const COUNTRIES: Record<string, Country> = {
  // --- EUROPE ---
  georgia: {
    id: "georgia",
    nameKa: "საქართველო",
    nameEn: "Georgia",
    capitalKa: "თბილისი",
    capitalEn: "Tbilisi",
    flag: "🇬🇪",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "საქართველოში ადამიანები უკვე 8000 წელია ამზადებენ გემრიელ წვენს ქვევრებში! აქ გვაქვს სრულიად განსაკუთრებული, ხვეული ასოები, რომლებიც სხვა არაფერს ჰგავს მთელ მსოფლიოში!",
    landmarks: [
      {
        nameKa: "ნარიყალას ციხესიმაგრე",
        image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უძველესი ქვის ციხე, რომელიც თბილისს ზემოდან გადმოჰყურებს."
      },
      {
        nameKa: "ანანურის ციხე და ჟინვალი",
        image: "https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ძველი ციხე-კოშკები ლურჯი ტბის პირას."
      },
      {
        nameKa: "გერგეთის სამება",
        image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მაღალ მწვერვალზე ღრუბლებში დამალული საოცარი ეკლესია."
      }
    ],
    localFoodKa: "ხაჭაპური (რომელიც ყველის ნამდვილი საოცრებაა) და ხინკალი!",
    foodImage: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/საქართველო",
    quiz: [
      {
        questionKa: "დედამიწის რომელი კერძია ყველაზე ცნობილი ყველიანი საოცრება საქართველოში?",
        choicesKa: ["სუში", "ხაჭაპური", "მაკარონი"],
        correctIndex: 1
      },
      {
        questionKa: "რამდენი წლის წინანდელი ქვევრები აღმოაჩინეს საქართველოში?",
        choicesKa: ["100 წლის", "8000 წლის", "50 წლის"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "საით გავაგრძელოთ მოგზაურობა, ჩემო პატარა მეგობარო?",
        choices: [
          { textKa: "კრუასანს დააგემოვნებდი საფრანგეთში? 🥐", countryId: "france" },
          { textKa: "თუ პიცას იტალიაში? 🍕", countryId: "italy" }
        ]
      }
    ]
  },
  france: {
    id: "france",
    nameKa: "საფრანგეთი",
    nameEn: "France",
    capitalKa: "პარიზი",
    capitalEn: "Paris",
    flag: "🇫🇷",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ფრანგებს ძალიან უყვართ გემრიელი ტკბილი მაკარუნები და ხრაშუნა ფუნთუშები. პარიზში მდებარეობს მსოფლიოში ყველაზე მდიდარი და დიდი მუზეუმი ლუვრი, სადაც იდუმალი მონა ლიზა იღიმის!",
    landmarks: [
      {
        nameKa: "ეიფელის კოშკი",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უზარმაზარი რკინის კოშკი, რომელიც საღამოს ვარსკვლავივით ციმციმებს!"
      },
      {
        nameKa: "ლუვრის მუზეუმი",
        image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მინის პირამიდა, სადაც უძველესი საგანძური ინახება."
      },
      {
        nameKa: "ტრიუმფალური თაღი",
        image: "https://images.unsplash.com/photo-1513002230722-370f803f498d?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ქვის კარიბჭე დიდი გამარჯვებების აღსანიშნავად."
      }
    ],
    localFoodKa: "კრუასანი, ბაგეტი და ფერადი მაკარუნები! 🥐🧁",
    foodImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/საფრანგეთი",
    quiz: [
      {
        questionKa: "რომელი ცნობილი კოშკი მდებარეობს საფრანგეთის დედაქალაქ პარიზში?",
        choicesKa: ["პიზის კოშკი", "ეიფელის კოშკი", "ბიგ ბენი"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი ცნობილი ნახატი ინახება ლუვრის მუზეუმში?",
        choicesKa: ["მონა ლიზა", "წითელი ციყვი", "მოცეკვავე რობოტი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "დასათვალიერებელი კიდევ ბევრია! საით წავიდეთ, ჩემო მეგობარო?",
        choices: [
          { textKa: "პიზის დახრილ კოშკს ვესტუმროთ იტალიაში! 🇮🇹", countryId: "italy" },
          { textKa: "დავბრუნდეთ საქართველოში ხინკლის საჭმელად! 🇬🇪", countryId: "georgia" }
        ]
      }
    ]
  },
  italy: {
    id: "italy",
    nameKa: "იტალია",
    nameEn: "Italy",
    capitalKa: "რომი",
    capitalEn: "Rome",
    flag: "🇮🇹",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "იტალიამ მთელ დედამიწას აჩუქა ყველაზე კარგი რამ - პიცა! იცი რომ იტალიას რუკაზე თუ შეხედავ, ის ზუსტად წააგავს მაღალქუსლიან მოდურ ჩექმას?",
    landmarks: [
      {
        nameKa: "კოლიზეუმი",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური უძველესი სტადიონი, სადაც გმირები თამაშობდნენ."
      },
      {
        nameKa: "პიზის კოშკი",
        image: "https://images.unsplash.com/photo-1543012474-ca267d383921?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი კოშკი, რომელიც დახრილია და ისე გამოიყურება, თითქოს ეცემა!"
      },
      {
        nameKa: "ვენეციის არხები",
        image: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ქალაქი სადაც მანქანების ნაცვლად ნავებით - გონდოლებით მოგზაურობენ!"
      }
    ],
    localFoodKa: "ხელით დამზადებული პიცა, პასტა და ნაყინი ჯელატო! 🍕🍦",
    foodImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/იტალია",
    quiz: [
      {
        questionKa: "დედამიწის რუკაზე რომელ ფორმას წააგავს იტალია?",
        choicesKa: ["ფეხბურთის ბურთს", "მაღალქუსლიან ჩექმას", "კოსმოსურ ხომალდს"],
        correctIndex: 1
      },
      {
        questionKa: "რა ჰქვია ვენეციაში სპეციალურ ლამაზ ნავებს?",
        choicesKa: ["ველოსიპედი", "გონდოლა", "ორთქლმავალი"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ვაგრძელებთ გზას! სად წავიდეთ ახლა?",
        choices: [
          { textKa: "ესპანეთში, სადაც მზიანი პლაჟებია! 🇪🇸", countryId: "spain" },
          { textKa: "ეგვიპტეში, დიდ პირამიდებთან! 🇪🇬", countryId: "egypt" }
        ]
      }
    ]
  },
  spain: {
    id: "spain",
    nameKa: "ესპანეთი",
    nameEn: "Spain",
    capitalKa: "მადრიდი",
    capitalEn: "Madrid",
    flag: "🇪🇸",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ესპანეთში ძალიან იცინიან და უყვართ ფერადი დღესასწაულები. მაგალითად, აქვთ ტომატინა - ფესტივალი, სადაც ადამიანები ერთმანეთს პომიდვრებს ესვრიან და ერთობიან!",
    landmarks: [
      {
        nameKa: "საგრადა ფამილია",
        image: "https://images.unsplash.com/photo-1583779457094-0cfcf3600871?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ქვიშის კოშკებივით ნაშენები უოცნებესი და უდიდესი ტაძარი ბარსელონაში."
      },
      {
        nameKa: "პარკი გუელი",
        image: "https://images.unsplash.com/photo-1523531294919-4b017f82113d?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მრავალფეროვანი მოზაიკით მორთული ფერადი ზღაპრული ბაღი."
      }
    ],
    localFoodKa: "პაელია (გემრიელი ბრინჯი ბოსტნეულით) და ტკბილი ჩუროსი! 🥘🥖",
    foodImage: "https://images.unsplash.com/photo-1534080391025-a77bde187373?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ესპანეთი",
    quiz: [
      {
        questionKa: "რომელ ფესტივალზე ესვრიან ესპანელები ერთმანეთს პომიდვრებს გასართობად?",
        choicesKa: ["წყალბურთობანა", "ტომატინა", "სტაფილობანა"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ესპანეთიდან საით გაფრინდებოდი?",
        choices: [
          { textKa: "პორტუგალიის ფერად ზღაპრულ სასახლეებში! 🇵🇹", countryId: "portugal" },
          { textKa: "აფრიკის ცხელ კენიაში მხეცებთან! 🇰🇪", countryId: "kenya" }
        ]
      }
    ]
  },
  uk: {
    id: "uk",
    nameKa: "დიდი ბრიტანეთი",
    nameEn: "United Kingdom",
    capitalKa: "ლონდონი",
    capitalEn: "London",
    flag: "🇬🇧",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ლონდონში წითელი ორსართულიანი ავტობუსები დადიან! აქ ცხოვრობს ბევრი პრინცესა და პრინცი, ხოლო ქუჩებში სამეფო გუშაგები დგანან, რომლებსაც უზარმაზარი ფუმფულა შავი ქუდები ახურავთ და გაღიმება ეკრძალებათ!",
    landmarks: [
      {
        nameKa: "ბიგ ბენის საათი",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მსოფლიოში ყველაზე ცნობილი და ზუსტი გიგანტური საათის კოშკი."
      },
      {
        nameKa: "ტაუერის ხიდი",
        image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ხიდი მდინარეზე, რომელიც შუაზე იხსნება გემების გასატარებლად."
      },
      {
        nameKa: "ლონდონის თვალი",
        image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური ეშმაკის ბორბალი საიდანაც მთელი ქალაქი ხელისგულივით ჩანს."
      }
    ],
    localFoodKa: "თევზი და კარტოფილი ფრი (Fish and Chips)! 🐟🍟",
    foodImage: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/დიდი_ბრიტანეთი",
    quiz: [
      {
        questionKa: "როგორი ფერის ავტობუსებია ძალიან პოპულარული ლონდონის ქუჩებში?",
        choicesKa: ["მწვანე", "ლურჯი", "წითელი ორსართულიანი"],
        correctIndex: 2
      },
      {
        questionKa: "რა ჰქვია ლონდონის ყველაზე ცნობილ საათის კოშკს?",
        choicesKa: ["ბიგ ბენი", "მაღალი კოშკი", "მზის საათი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "საით გავფრინდეთ ლონდონიდან?",
        choices: [
          { textKa: "ამერიკაში თავისუფლების ქანდაკების სანახავად! 🇺🇸", countryId: "usa" },
          { textKa: "გერმანიის ზღაპრულ სასახლეებში! 🇩🇪", countryId: "germany" }
        ]
      }
    ]
  },
  germany: {
    id: "germany",
    nameKa: "გერმანია",
    nameEn: "Germany",
    capitalKa: "ბერლინი",
    capitalEn: "Berlin",
    flag: "🇩🇪",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "გერმანიაში ძალიან ბევრი უძველესი სათამაშო კოშკი და ზღაპრული სასახლეა! სწორედ აქ დაიწერა ზღაპარი „წითელქუდა“ და „ფიფქია“. ასევე, აქ გამოიგონეს ბავშვების საყვარელი პლასტილინი და გემრიელი ტკბილი რეზინის დათუნიები „ჰარიბო“!",
    landmarks: [
      {
        nameKa: "ნოიშვანშტაინის სასახლე",
        image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ზღაპრული კოშკებიანი სასახლე, რომლის მიხედვითაც დისნეის ლოგო შეიქმნა!"
      },
      {
        nameKa: "ბრანდენბურგის თაღი",
        image: "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური ქვის კარიბჭე ბერლინში, რომლის თავზეც ოთხ ცხენზე ამხედრებული ანგელოზის ეტლი დგას."
      }
    ],
    localFoodKa: "გერმანული პრეცელები (ხრაშუნა მარილიანი ორცხობილები) და ვაშლის შტრუდელი! 🥨🍎",
    foodImage: "https://images.unsplash.com/photo-1578491873722-b0b2e3e29f7f?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/გერმანია",
    quiz: [
      {
        questionKa: "რომელი დისნეისეული ზღაპრული სასახლე მდებარეობს გერმანიაში?",
        choicesKa: ["ეიფელის სასახლე", "ნოიშვანშტაინის სასახლე", "დინოზავრების კოშკი"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი ტკბილი რეზინის სათამაშო კანფეტი გამოიგონეს გერმანიაში?",
        choicesKa: ["შოკოლადის ფილა", "რეზინის დათუნიები", "ყინულოვანი კანფეტი"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ზღაპრული გერმანიიდან საით გავაგრძელოთ გზა?",
        choices: [
          { textKa: "ჩეხეთის საოცარ ასტრონომიულ საათთან! 🇨🇿", countryId: "czech" },
          { textKa: "საფრანგეთში კრუასანების დასაგემოვნებლად! 🥐", countryId: "france" }
        ]
      }
    ]
  },
  greece: {
    id: "greece",
    nameKa: "საბერძნეთი",
    nameEn: "Greece",
    capitalKa: "ათენი",
    capitalEn: "Athens",
    flag: "🇬🇷",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "საბერძნეთი ძალიან მზიანი და თბილი ქვეყანაა, სადაც ათასობით ლურჯი კუნძულია! სწორედ აქ დაიბადა ოლიმპიური თამაშები, სადაც მსოფლიოს უძლიერესი ადამიანები ეჯიბრებოდნენ ერთმანეთს და გამარჯვებულებს ზეთისხილის ფოთლების გვირგვინით ამკობდნენ!",
    landmarks: [
      {
        nameKa: "აკროპოლისი და პართენონი",
        image: "https://images.unsplash.com/photo-1555992336-03a23c7b20eb?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძველი საბერძნეთის გმირებისა და ღმერთების ულამაზესი თეთრი ტაძარი."
      },
      {
        nameKa: "სანტორინის კუნძული",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ზღვის პირას აშენებული თეთრი სახლები ლურჯი მრგვალი სახურავებით."
      }
    ],
    localFoodKa: "ბერძნული გემრიელი სალათი და გირო! 🥗🌮",
    foodImage: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/საბერძნეთი",
    quiz: [
      {
        questionKa: "სად დაიბადა და პირველად სად ჩატარდა ოლიმპიური თამაშები?",
        choicesKa: ["საფრანგეთში", "საბერძნეთში", "ჩინეთში"],
        correctIndex: 1
      },
      {
        questionKa: "რა ფერისაა სანტორინის ულამაზესი სახლები და მათი სახურავები?",
        choicesKa: ["თეთრი და ლურჯი", "წითელი და მწვანე", "ყვითელი და შავი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ბერძნული მზის შემდეგ სად ვიმოგზაუროთ?",
        choices: [
          { textKa: "უკრაინაში მზესუმზირების ულამაზეს მინდვრებში! 🇺🇦", countryId: "ukraine" },
          { textKa: "იტალიაში გემრიელი ნაყინის საჭმელად! 🍦", countryId: "italy" }
        ]
      }
    ]
  },
  ukraine: {
    id: "ukraine",
    nameKa: "უკრაინა",
    nameEn: "Ukraine",
    capitalKa: "კიევი",
    capitalEn: "Kyiv",
    flag: "🇺🇦",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "უკრაინა მზესუმზირების ულამაზესი ოქროსფერი მინდვრების ქვეყანაა! აქ ძალიან უყვართ მხიარული ცეკვა „ჰოპაკი“ და აქვთ საოცარი მინის სათამაშოები. მსოფლიოში ყველაზე გრძელი მუსიკალური ინსტრუმენტი ტრემბიტა სწორედ უკრაინაში გამოიგონეს!",
    landmarks: [
      {
        nameKa: "კიევის წმინდა სოფიის ტაძარი",
        image: "https://images.unsplash.com/photo-1561542320-9a18cd340469?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოქროს გუმბათებიანი ულამაზესი და უძველესი ტაძარი ხავერდოვან პარკში."
      },
      {
        nameKa: "სასიყვარულო მწვანე გვირაბი",
        image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ხეებისგან ბუნებრივად შექმნილი მწვანე ზღაპრული გვირაბი, სადაც ძველი მატარებელი დადის."
      }
    ],
    localFoodKa: "ტრადიციული უკრაინული ბორში და ვარენიკები! 🥣🥟",
    foodImage: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/უკრაინა",
    quiz: [
      {
        questionKa: "რომელი ყვითელი და კაშკაშა ყვავილების დიდი ოქროსფერი მინდვრებით არის ცნობილი უკრაინა?",
        choicesKa: ["ვარდები", "მზესუმზირები", "გვირილები"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი გემრიელი წითელი წვნიანია უკრაინული სამზარეულოს სიამაყე?",
        choicesKa: ["პიცა", "ბორში", "სუში"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "უკრაინიდან საით გავფრინდეთ?",
        choices: [
          { textKa: "ნიდერლანდებში ფერადი ტიტების საყურებლად! 🇳🇱", countryId: "netherlands" },
          { textKa: "საკუთარ ლამაზ საქართველოში! 🇬🇪", countryId: "georgia" }
        ]
      }
    ]
  },
  netherlands: {
    id: "netherlands",
    nameKa: "ნიდერლანდები",
    nameEn: "Netherlands",
    capitalKa: "ამსტერდამი",
    capitalEn: "Amsterdam",
    flag: "🇳🇱",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ნიდერლანდები ტიტების ფერადი ყვავილების და გიგანტური ქარის წისქვილების სამშობლოა! აქ ადამიანები იმდენად ბევრს დადიან ველოსიპედებით, რომ ქალაქებში მანქანებზე მეტი ველოსიპედია. ასევე, აქ გამოიგონეს ხის მხიარული ფეხსაცმელი - კლომპები!",
    landmarks: [
      {
        nameKa: "ქარის წისქვილები კინდერდეიკში",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძველი, ლამაზი ქარის წისქვილები მდინარის პირას."
      },
      {
        nameKa: "კეუკენჰოფის ტიტების ბაღი",
        image: "https://images.unsplash.com/photo-1550953164-ded164dede92?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ფერადი ტიტების უზარმაზარი ზღაპრული ხალიჩა, რომელიც გაზაფხულზე ყვავის."
      }
    ],
    localFoodKa: "ტკბილი ვაფლები კარამელით (Stroopwafels) და ჰოლანდიური ყველი! 🧇🧀",
    foodImage: "https://images.unsplash.com/photo-1598214886806-c87b2a370944?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ნიდერლანდები",
    quiz: [
      {
        questionKa: "რომელი ფერადი გაზაფხულის ყვავილია ნიდერლანდების მთავარი სიმბოლო?",
        choicesKa: ["ტიტა", "ია", "ვარდი"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი ტრანსპორტია ყველაზე პოპულარული ნიდერლანდებში სამოგზაუროდ?",
        choicesKa: ["კოსმოსური რაკეტა", "ველოსიპედი", "საბაგირო"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ტიტების მინდვრებიდან საით გავაგრძელოთ გზა?",
        choices: [
          { textKa: "შვეიცარიის თოვლიან ალპებში სათამაშოდ! 🇨🇭", countryId: "switzerland" },
          { textKa: "გერმანიის ზღაპრულ სასახლეში! 🇩🇪", countryId: "germany" }
        ]
      }
    ]
  },
  switzerland: {
    id: "switzerland",
    nameKa: "შვეიცარია",
    nameEn: "Switzerland",
    capitalKa: "ბერნი",
    capitalEn: "Bern",
    flag: "🇨🇭",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "შვეიცარიაში არის მსოფლიოში ყველაზე მაღალი და ლამაზი თოვლიანი მთები, სადაც ალპური კეთილი ძროხები ბალახობენ და ზარებსაწკაპუნებენ! აქ მზადდება ყველაზე ნაზი შოკოლადები და უზუსტესი ხელის საათები, რომლებიც არასდროს აგვიანებენ!",
    landmarks: [
      {
        nameKa: "მატერჰორნის მთა",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "პირამიდის ფორმის ულამაზესი თოვლიანი მწვერვალი, რომელიც შოკოლადის ფილა „ტობლერონის“ შეფუთვაზეა დახატული!"
      },
      {
        nameKa: "ჟენევის ტბა და შილიონის ციხესიმაგრე",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "დიდი წყლის სარკე წყლის პირას გაშენებული ძველი ლამაზი ციხესიმაგრით."
      }
    ],
    localFoodKa: "შვეიცარიული შოკოლადი და ყველიანი ფონდიუ! 🍫🧀",
    foodImage: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/შვეიცარია",
    quiz: [
      {
        questionKa: "რომელ ცნობილ მთებში ბალახობენ მხიარული შვეიცარიული ძროხები?",
        choicesKa: ["კავკასიონზე", "ალპებში", "ჰიმალაებში"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი ფორმისაა მატერჰორნის საოცარი მთა შვეიცარიაში?",
        choicesKa: ["მრგვალი როგორც ბურთი", "სამკუთხა პირამიდა", "ბრტყელი როგორც მაგიდა"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ალპების თოვლის შემდეგ სად გვინდა მოგზაურობა?",
        choices: [
          { textKa: "შვედეთის ცივ ჩრდილოეთში ვიკინგების გემზე! 🇸🇪", countryId: "sweden" },
          { textKa: "ესპანეთის ცხელ ფესტივალზე! 🇪🇸", countryId: "spain" }
        ]
      }
    ]
  },
  sweden: {
    id: "sweden",
    nameKa: "შვედეთი",
    nameEn: "Sweden",
    capitalKa: "სტოკჰოლმი",
    capitalEn: "Stockholm",
    flag: "🇸🇪",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "შვედეთი ჩრდილოეთის თოვლიანი საოცრებაა, სადაც ძველად მამაცი მეზღვაურები - ვიკინგები ცხოვრობდნენ! სწორედ აქ გამოიგონეს ბავშვების საყვარელი პერსონაჟი - „პეპი გრძელიწინდა“ და სახურავზე მცხოვრები მხიარული „კარლსონი“. აქ საოცარი ჩრდილოეთის ნათებაც ციმციმებს!",
    landmarks: [
      {
        nameKa: "ვასას მუზეუმი",
        image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ნამდვილი, უზარმაზარი ვიკინგების დროინდელი ხის გემი, რომელიც წყლიდან ამოიყვანეს."
      },
      {
        nameKa: "გამლა სტანი (ძველი ქალაქი)",
        image: "https://images.unsplash.com/photo-1595181741584-ca986af65178?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ფერადი ვიწრო სახლები და ქვაფენილიანი პატარა ქუჩები."
      }
    ],
    localFoodKa: "შვედური ხორცის ბურთულები (Meatballs) კენკრის სოუსით! 🧆🍒",
    foodImage: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/შვედეთი",
    quiz: [
      {
        questionKa: "რომელი მხიარული და ცელქი ზღაპრის პერსონაჟები დაიბადნენ შვედი მწერლის ხელით?",
        choicesKa: ["პეპი გრძელიწინდა და კარლსონი", "პოკემონები", "მიკი მაუსი"],
        correctIndex: 0
      },
      {
        questionKa: "ვინ იყვნენ ძველი შვედი მეზღვაურები, რომელთა ხის გემების ნახვა დღესაც შეიძლება სტოკჰოლმში?",
        choicesKa: ["კოსმონავტები", "ვიკინგები", "მეკობრეები"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ჩრდილოეთის თავგადასავლების შემდეგ საით წავიდეთ?",
        choices: [
          { textKa: "გერმანიის ზღაპრულ ციხესიმაგრეში! 🇩🇪", countryId: "germany" },
          { textKa: "დიდ ბრიტანეთში საათი ბიგ ბენის სანახავად! 🇬🇧", countryId: "uk" }
        ]
      }
    ]
  },
  portugal: {
    id: "portugal",
    nameKa: "პორტუგალია",
    nameEn: "Portugal",
    capitalKa: "ლისაბონი",
    capitalEn: "Lisbon",
    flag: "🇵🇹",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "პორტუგალია ევროპის ყველაზე დასავლეთი ქვეყანაა, საიდანაც უძველესი მეზღვაურები ოკეანეში გადიოდნენ ახალი ქვეყნების აღმოსაჩენად! აქ ფასადები მთლიანად მორთულია ულამაზესი ცისფერი მოხატული კაფელებით, რომლებსაც „აზულეჟუ“ ჰქვია, და ძალიან უყვართ მუსიკა!",
    landmarks: [
      {
        nameKa: "პენას სასახლე სინტრაში",
        image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ფერადი, ყვითელ-წითელი ზღაპრული სასახლე, რომელიც მაღალ მთაზე ტყეში დგას."
      },
      {
        nameKa: "ბელენის კოშკი ლისაბონში",
        image: "https://images.unsplash.com/photo-1509840144374-4776ab339c09?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძველი თავდაცვითი კოშკი უშუალოდ წყალში, საიდანაც გემები მიემგზავრებოდნენ."
      }
    ],
    localFoodKa: "პასტელ დე ნატა (ხრაშუნა ტკბილი ნამცხვარი ნაზი კრემით) 🧁🥧",
    foodImage: "https://images.unsplash.com/photo-1598214886806-c87b2a370944?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/პორტუგალია",
    quiz: [
      {
        questionKa: "რა ჰქვია ულამაზეს პორტუგალიურ მოხატულ ფილებს, რომლებითაც სახლებს რთავენ?",
        choicesKa: ["ფეხბურთის ბლოკები", "აზულეჟუ", "თიხის აგური"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი ფერადი ზღაპრული სასახლე დგას სინტრას ტყიან მთაზე?",
        choicesKa: ["პენას სასახლე", "ეიფელის კოშკი", "სინათლის შუქურა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ულამაზესი პორტუგალიიდან სად გავაგრძელოთ გზა?",
        choices: [
          { textKa: "ესპანეთის მხიარულ ქუჩებში! 🇪🇸", countryId: "spain" },
          { textKa: "საფრანგეთში კრუასანების დასაგემოვნებლად! 🥐", countryId: "france" }
        ]
      }
    ]
  },
  austria: {
    id: "austria",
    nameKa: "ავსტრია",
    nameEn: "Austria",
    capitalKa: "ვენა",
    capitalEn: "Vienna",
    flag: "🇦🇹",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ავსტრია საოცარი მუსიკის სამშობლოა, სწორედ აქ ცხოვრობდა და ქმნიდა ბავშვების საყვარელი კომპოზიტორი ვოლფგანგ ამადეუს მოცარტი! აქ არის დიდებული სასახლეები, სადაც ძველად მეფეები და დედოფლები ბურთებს მართავდნენ, და უამრავი თოვლიანი მთა!",
    landmarks: [
      {
        nameKa: "შენბრუნის სასახლე ვენაში",
        image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "იმპერატორების გიგანტური ოქროსფერი სასახლე ულამაზესი ბაღებითა და მსოფლიოში უძველესი ზოოპარკით!"
      },
      {
        nameKa: "ჰალშტატის ტბისპირა სოფელი",
        image: "https://images.unsplash.com/photo-1520156555610-ef163860bb63?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მთებს შორის დამალული საოცარი პატარა სოფელი, რომელიც პირდაპირ ლურჯი ტბის პირასაა გაშენებული."
      }
    ],
    localFoodKa: "ვენური შნიცელი და ნაზი შოკოლადის ტორტი „ზახერი“! 🥩🍫",
    foodImage: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ავსტრია",
    quiz: [
      {
        questionKa: "რომელი ცნობილი კომპოზიტორი დაიბადა და მოღვაწეობდა ავსტრიაში?",
        choicesKa: ["მოცარტი", "სანტა კლაუსი", "რობოტი კოკო"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი უძველესი ტბისპირა ზღაპრული სოფელია ცნობილი ავსტრიაში?",
        choicesKa: ["ჰალშტატი", "ბროდვეი", "ლონდონის თვალი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ულამაზესი მუსიკალური ვენიდან სად გავფრინდეთ?",
        choices: [
          { textKa: "გერმანიის სათამაშო კოშკებთან! 🇩🇪", countryId: "germany" },
          { textKa: "შვეიცარიის თოვლიან ალპებში ძროხებთან! 🇨🇭", countryId: "switzerland" }
        ]
      }
    ]
  },
  ireland: {
    id: "ireland",
    nameKa: "ირლანდია",
    nameEn: "Ireland",
    capitalKa: "დუბლინი",
    capitalEn: "Dublin",
    flag: "🇮🇪",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ირლანდიას „ზურმუხტის კუნძულს“ უწოდებენმწვანე ბუნების გამო! აქ დაიბადა ლეგენდები პატარა ჯადოსნურ კაცუნებზე - ლეპრეკონებზე, რომლებიც ცისარტყელის ბოლოში ოქროს ქოთნებს მალავენ. ასევე, ირლანდიაში საერთოდ არ ბინადრობენ გველები!",
    landmarks: [
      {
        nameKa: "მოჰერის გიგანტური კლდეები",
        image: "https://images.unsplash.com/photo-1490750961181-484d97cb310a?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოკეანის პირას აღმართული თავბრუდამხვევი მწვანე კლდეები, სადაც ტალღები ეხეთქება."
      },
      {
        nameKa: "ტრინიტის კოლეჯის ბიბლიოთეკა",
        image: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ჰარი პოტერის სკოლასავით დიდებული და ძველი ბიბლიოთეკა თაღოვანი ჭერითა და ათასობით წიგნით."
      }
    ],
    localFoodKa: "ირლანდიური კარტოფილის კერძი კოლკენონი! 🥔🥬",
    foodImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ირლანდია",
    quiz: [
      {
        questionKa: "რომელ ჯადოსნურ პატარა არსებებზე დაიბადა ლეგენდები ირლანდიაში?",
        choicesKa: ["დრაკონებზე", "ლეპრეკონებზე", "დინოზავრებზე"],
        correctIndex: 1
      },
      {
        questionKa: "რა ფერის გამო უწოდებენ ირლანდიას „ზურმუხტის კუნძულს“?",
        choicesKa: ["ლურჯი წყლების", "მწვანე ბუნების", "ოქროსფერი უდაბნოს"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ლეპრეკონების მწვანე კუნძულიდან საით გავფრინდეთ?",
        choices: [
          { textKa: "დიდ ბრიტანეთში ლონდონის თვალის სანახავად! 🇬🇧", countryId: "uk" },
          { textKa: "ნორვეგიის საოცარ ფიორდებში! 🇳🇴", countryId: "norway" }
        ]
      }
    ]
  },
  belgium: {
    id: "belgium",
    nameKa: "ბელგია",
    nameEn: "Belgium",
    capitalKa: "ბრიუსელი",
    capitalEn: "Brussels",
    flag: "🇧🇪",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ბელგიაში აწარმოებენ მსოფლიოში საუკეთესო შოკოლადს! სწორედ აქ გამოიგონეს ბავშვების საყვარელი გემრიელი კარტოფილი ფრი (ფრიტები), ტკბილი ვაფლები და მხიარული პატარა ლურჯი არსებები - სმურფები!",
    landmarks: [
      {
        nameKa: "ატომიუმი ბრიუსელში",
        image: "https://images.unsplash.com/photo-1558285517-5502c46fbe85?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური რკინის კონსტრუქცია, რომელიც გადიდებულ ატომს ჰგავს, სადაც კავშირებში ლიფტები დადის!"
      },
      {
        nameKa: "გრან-პლასი",
        image: "https://images.unsplash.com/photo-1491557342268-9c4c2514083b?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოქროთი მოვარაყებული ულამაზესი სასახლეების მოედანი, სადაც ხანდახან ყვავილების გიგანტურ ხალიჩას აგებენ."
      }
    ],
    localFoodKa: "ბელგიური ხრაშუნა ვაფლები და საუკეთესო შოკოლადი! 🧇🍫",
    foodImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ბელგია",
    quiz: [
      {
        questionKa: "რომელი პატარა ლურჯი ზღაპრული პერსონაჟები გამოიგონეს ბელგიაში?",
        choicesKa: ["მინიონები", "სმურფები", "ტელეღიპუცები"],
        correctIndex: 1
      },
      {
        questionKa: "რა ფორმა აქვს ბრიუსელის საოცარ ატომიუმის გრანდიოზულ ნაგებობას?",
        choicesKa: ["გიგანტური ატომის სახე აქვს", "უზარმაზარი ნესვის ფორმა აქვს", "მატარებლის ფორმა აქვს"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ტკბილი შოკოლადის ბელგიიდან სად წავიდეთ?",
        choices: [
          { textKa: "ნიდერლანდებში ველოსიპედებით სასირბილოდ! 🇳🇱", countryId: "netherlands" },
          { textKa: "საფრანგეთში ეიფელის კოშკზე ასასვლელად! 🇫🇷", countryId: "france" }
        ]
      }
    ]
  },
  poland: {
    id: "poland",
    nameKa: "პოლონეთი",
    nameEn: "Poland",
    capitalKa: "ვარშავა",
    capitalEn: "Warsaw",
    flag: "🇵🇱",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "პოლონეთში არის ნამდვილი მიწისქვეშა მარილის სამეფო! იქ ყველაფერი - ჭაღები, კედლები და იატაკიც კი მარილისგანაა დამზადებული. ასევე, პოლონეთში ცხოვრობს ათასობით ლამაზი თეთრი ყარყატი, და აქედან იყო დიდი მეცნიერი კოპერნიკი, რომელმაც თქვა, რომ დედამიწა მზის გარშემო ტრიალებს!",
    landmarks: [
      {
        nameKa: "ვაველის სამეფო ციხესიმაგრე კრაკოვში",
        image: "https://images.unsplash.com/photo-1582650841262-b1db6ccbe7b7?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მდინარის პირას აღმართული მეფეების ულამაზესი ციხე, რომლის ძირშიც ცეცხლისმფრქვეველი დრაკონის ძეგლი დგას!"
      },
      {
        nameKa: "ველიჩკის მარილის შახტა",
        image: "https://images.unsplash.com/photo-1616012480717-fd9867059ca0?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მიწისქვეშა საოცრება, მარილისგან გამოკვეთილი ტაძრებით, ქანდაკებებითა და დიდი დარბაზებით."
      }
    ],
    localFoodKa: "პოლონური პიეროგი (გემრიელი მოხარშული კვერები ყველით ან ხილით) 🥟🍓",
    foodImage: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/პოლონეთი",
    quiz: [
      {
        questionKa: "რისგან არის დამზადებული ველიჩკის უნიკალური მიწისქვეშა სამლოცველოები და ქანდაკებები?",
        choicesKa: ["შოკოლადისგან", "მარილისგან", "ხისგან"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი მფრინავი ფრინველი არის პოლონეთის ერთ-ერთი საყვარელი სიმბოლო, რომელიც ბუდობს სახურავებზე?",
        choicesKa: ["ყარყატი (წერო)", "პინგვინი", "თუთიყუში"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მიწისქვეშა მარილის სამეფოდან სად წავიდეთ?",
        choices: [
          { textKa: "უკრაინის მზესუმზირების მინდვრებში! 🇺🇦", countryId: "ukraine" },
          { textKa: "გერმანიის ზღაპრულ სასახლეებში! 🇩🇪", countryId: "germany" }
        ]
      }
    ]
  },
  norway: {
    id: "norway",
    nameKa: "ნორვეგია",
    nameEn: "Norway",
    capitalKa: "ოსლო",
    capitalEn: "Oslo",
    flag: "🇳🇴",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ნორვეგიაში არის ზღაპრული ფიორდები - ღრმა და ვიწრო ლურჯი ყურეები მაღალ მთებს შორის! ზამთარში აქ ცაზე ყველაზე ეფექტური ჩრდილოეთის ნათება ჩნდება, ხოლო ზაფხულში მზე საერთოდ არ ჩადის, თუნდაც შუაღამე იყოს - ამიტომ მას შუაღამის მზის ქვეყანას უწოდებენ!",
    landmarks: [
      {
        nameKa: "ნორვეგიული ფიორდები",
        image: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტურ მთებს შორის დამალული მშვიდი ლურჯი წყლები, სადაც თოლიები დაფრინავენ."
      },
      {
        nameKa: "ლოფოტენის კუნძულების თევზსაჭერი სოფლები",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "წითელი ხის პატარა სახლები, რომლებიც ოკეანის სანაპიროზე, კლდეების ძირში დგას."
      }
    ],
    localFoodKa: "უგემრიელესი წითელი ნორვეგიული ორაგული! 🐟🍣",
    foodImage: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ნორვეგია",
    quiz: [
      {
        questionKa: "როგორ ეწოდება მთებს შორის მოქცეულ ნორვეგიულ ვიწრო ლურჯ ყურეებს?",
        choicesKa: ["ფიორდები", "უდაბნოები", "ნიაგარა"],
        correctIndex: 0
      },
      {
        questionKa: "რა საოცარი ფერადი ციმციმა მოვლენა ჩნდება ნორვეგიის ზამთრის ცაზე?",
        choicesKa: ["ცისარტყელათა წვიმა", "ჩრდილოეთის ნათება", "ქვიშის ქარიშხალი"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ცივი ფიორდებიდან სად გავაგრძელოთ გზა?",
        choices: [
          { textKa: "შვედეთის მხიარულ ძველ ქალაქში! 🇸🇪", countryId: "sweden" },
          { textKa: "ფინეთში ნამდვილ თოვლის პაპასთან! 🇫🇮", countryId: "finland" }
        ]
      }
    ]
  },
  finland: {
    id: "finland",
    nameKa: "ფინეთი",
    nameEn: "Finland",
    capitalKa: "ჰელსინკი",
    capitalEn: "Helsinki",
    flag: "🇫🇮",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ფინეთში, კერძოდ ლაპლანდიაში, ცხოვრობს ნამდვილი სანტა კლაუსი (თოვლის პაპა)! აქ ზამთარში ყველაფერი თეთრი თოვლითაა დაფარული, დადიან ჩრდილოეთის ირმები და ბავშვებს შეუძლიათ ძაღლებით შებმული მარხილით ისრიალონ! ფინეთში სურვილების ასრულება ოცნება აღარაა!",
    landmarks: [
      {
        nameKa: "სანტა კლაუსის სოფელი ლაპლანდიაში",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოფიციალური ადგილი, სადაც სანტა წერილებს კითხულობს, ირმები ჰყავს და ხალხს ხვდება!"
      },
      {
        nameKa: "ათასი ტბის მხარე",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ხშირი მწვანე ტყეები, რომლებშიც ათასობით სუფთა ცისფერი ტბაა გაბნეული."
      }
    ],
    localFoodKa: "ფინური კენკრის ღვეზელი და თბილი წვენები! 🥧🍓",
    foodImage: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ფინეთი",
    quiz: [
      {
        questionKa: "რომელი მსოფლიოში ცნობილი კეთილი მოხუცი ცხოვრობს ფინეთის ლაპლანდიაში?",
        choicesKa: ["ბურატინო", "სანტა კლაუსი", "მეკობრეების კაპიტანი"],
        correctIndex: 1
      },
      {
        questionKa: "რომელ ცხოველებს იყენებს სანტა თავისი ჯადოსნური მარხილის სატარებლად?",
        choicesKa: ["ჟირაფებს", "ჩრდილოეთის ირმებს", "ვეფხვებს"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "თოვლიანი ლაპლანდიიდან საით მივდივართ?",
        choices: [
          { textKa: "ნორვეგიაში საოცარი ფიორდების სანახავად! 🇳🇴", countryId: "norway" },
          { textKa: "შვედეთში ძველ ვიკინგების გემზე! 🇸🇪", countryId: "sweden" }
        ]
      }
    ]
  },
  czech: {
    id: "czech",
    nameKa: "ჩეხეთი",
    nameEn: "Czech Republic",
    capitalKa: "პრაღა",
    capitalEn: "Prague",
    flag: "🇨🇿",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ჩეხეთის დედაქალაქ პრაღას „ასკოშკიან ქალაქს“ უწოდებენ მისი საოცარი ძველი შენობების გამო! აქ არის უძველესი დიდი ასტრონომიული საათი ორლოი, რომელიც ყოველი საათის შესრულებისას მუსიკას უკრავს და მოძრავ თოჯინებს აჩვენებს ყველას გასართობად!",
    landmarks: [
      {
        nameKa: "კარლის ხიდი პრაღაში",
        image: "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძველი გოტიკური ქვის ხიდი ქანდაკებებით, სადაც მხატვრები და მუსიკოსები უკრავენ."
      },
      {
        nameKa: "პრაღის ასტრონომიული საათი",
        image: "https://images.unsplash.com/photo-1527838832700-50592524df7e?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი ძველი კედლის საათი, რომელიც თვეებს, თანავარსკვლავედებსა და მთვარის ფაზებს აჩვენებს!"
      }
    ],
    localFoodKa: "ტრდელნიკი (შაქრითა და დარიჩინით მოყრილი ტკბილი ხვეული ფუნთუშა) 🥨🍩",
    foodImage: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ჩეხეთი",
    quiz: [
      {
        questionKa: "რა ჰქვია პრაღის ცნობილ ასტრონომიულ საათს, რომელიც წარმოდგენებს მართავს?",
        choicesKa: ["ბიგ ბენი", "ორლოი", "კუკუ-საათი"],
        correctIndex: 1
      },
      {
        questionKa: "რომელი გემრიელი ტკბილი ხვეული ფუნთუშაა ჩეხეთის ტურისტების საყვარელი ნუგბარი?",
        choicesKa: ["ტრდელნიკი", "ხინკალი", "პიცა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ზღაპრული პრაღიდან სად გვინდა წასვლა?",
        choices: [
          { textKa: "გერმანიის ულამაზეს სასახლეებში! 🇩🇪", countryId: "germany" },
          { textKa: "ავსტრიაში მოცარტის მშობლიურ ვენაში! 🇦🇹", countryId: "austria" }
        ]
      }
    ]
  },
  croatia: {
    id: "croatia",
    nameKa: "ხორვატია",
    nameEn: "Croatia",
    capitalKa: "ზაგრები",
    capitalEn: "Zagreb",
    flag: "🇭🇷",
    continentId: "europe",
    continentKa: "ევროპა",
    funFactKa: "ხორვატიაში არის ულამაზესი პარკი, სადაც 16 დიდი ტბა და 70-ზე მეტი ცქრიალა ჩანჩქერია ერთმანეთთან დაკავშირებული! ასევე, იცოდი რომ სწორედ ხორვატიაში გამოიგონეს მამაკაცის თანამედროვე ტანსაცმლის აქსესუარი - ჰალსტუხი?",
    landmarks: [
      {
        nameKa: "პლიტვიცეს ტბების ეროვნული პარკი",
        image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ხეებს შორის ჩამალული ზურმუხტისფერი ტბები და უამრავი მოჩუხჩუხე ჩანჩქერი."
      },
      {
        nameKa: "დუბროვნიკის ძველი გალავანი",
        image: "https://images.unsplash.com/photo-1555990538-9e900a0dc219?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ზღვის პირას მდებარე უძველესი ქვის გალავანი, რომელზეც სიარულიც შეიძლება."
      }
    ],
    localFoodKa: "ხორვატიული ზაგორსკი შტრუკლი (გამომცხვარი ხაჭოს ხვეულები) 🧀🥐",
    foodImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ხორვატია",
    quiz: [
      {
        questionKa: "რომელი აქსესუარი გამოიგონეს ხორვატიაში, რომელსაც კაცები კოსტუმზე ატარებენ?",
        choicesKa: ["ჰალსტუხი", "ქუდი", "სათვალე"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი პარკითაა ცნობილი ხორვატია, სადაც ათობით ტბა და ჩანჩქერი ერთადაა?",
        choicesKa: ["პლიტვიცეს ტბების პარკი", "დისნეილენდი", "საჰარას უდაბნო"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ზღაპრული ჩანჩქერებიდან საით გავფრინდეთ?",
        choices: [
          { textKa: "საბერძნეთში სანტორინის ლურჯ კუნძულებზე! 🇬🇷", countryId: "greece" },
          { textKa: "იტალიის მშვენიერ ვენეციაში! 🇮🇹", countryId: "italy" }
        ]
      }
    ]
  },

  // --- ASIA ---
  japan: {
    id: "japan",
    nameKa: "იაპონია",
    nameEn: "Japan",
    capitalKa: "ტოკიო",
    capitalEn: "Tokyo",
    flag: "🇯🇵",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "იაპონია რობოტებისა და უახლესი სათამაშოების სამშობლოა. აქ დადიან მატარებლები, რომლებიც ისე სწრაფად მიქრიან, რომ ბორბლებით ლიანდაგსაც არ ეხებიან, თითქოს ჰაერში დაფრინავენ!",
    landmarks: [
      {
        nameKa: "ფუძიამას მთა",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი წმინდა მთა-ვულკანი, რომელსაც თავზე თეთრი ქუდი ახურავს."
      },
      {
        nameKa: "ტოკიოს კოშკი",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი წითელი და თეთრი კოშკი, რომელიც ღამით ანათებს."
      },
      {
        nameKa: "კიოტოს ტაძრები",
        image: "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "წითელი ხის კარიბჭეები, რომლებიც გაზაფხულზე საკურას ყვავილებში იძირებიან."
      }
    ],
    localFoodKa: "სუში, რამენი და ბრინჯის ნაზი ტკბილეული მოჩი! 🍣🍡",
    foodImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/იაპონია",
    quiz: [
      {
        questionKa: "რომელი საყვარელი მულტფილმებისა და თამაშების სამშობლოა იაპონია?",
        choicesKa: ["ანიმე და პოკემონი", "ყინულის დედოფალი", "მიკი მაუსი"],
        correctIndex: 0
      },
      {
        questionKa: "რა ჰქვია თოვლიან წმინდა მთას იაპონიაში?",
        choicesKa: ["ევერესტი", "მაუნთ რაშმორი", "ფუძიამა"],
        correctIndex: 2
      }
    ],
    dilemmas: [
      {
        questionKa: "იაპონია გასაოცარია! სად წავიდეთ შემდეგ?",
        choices: [
          { textKa: "ავსტრალიაში კენგურუების სანახავად! 🦘", countryId: "australia" },
          { textKa: "ბრაზილიაში ფერად კარნავალზე! 🇧🇷", countryId: "brazil" }
        ]
      }
    ]
  },
  china: {
    id: "china",
    nameKa: "ჩინეთი",
    nameEn: "China",
    capitalKa: "პეკინი",
    capitalEn: "Beijing",
    flag: "🇨🇳",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ჩინეთში გამოიგონეს ქაღალდი, ფეიერვერკები და ჩაი, რომელსაც ყოველდღე ვსვამთ ქვეყანაში! ეს არის მსოფლიოში ერთადერთი ადგილი, სადაც ველური პანდები ბინადრობენ და ბამბუკს ჭამენ.",
    landmarks: [
      {
        nameKa: "დიდი ჩინეთის კედელი",
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უდიდესი ქვის კედელი მთებს შორის, რომელიც კოსმოსიდანაც კი ჩანს!"
      },
      {
        nameKa: "აკრძალული ქალაქი",
        image: "https://images.unsplash.com/photo-1547989453-11e67ffb3885?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ოქროსფერი სასახლეები, სადაც ძველად იმპერატორები ცხოვრობდნენ."
      }
    ],
    localFoodKa: "ჩინური დამპლინგები და ატრია ბოსტნეულით! 🥟🥢",
    foodImage: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ჩინეთის_სახალხო_რესპუბლიკა",
    quiz: [
      {
        questionKa: "რომელი საყვარელი ცხოველი ცხოვრობს ჩინეთის ბამბუკის ტყეებში?",
        choicesKa: ["ლომი", "გიგანტური პანდა", "ჟირაფი"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "საით მიგვიყვანს გზა ჩინეთიდან?",
        choices: [
          { textKa: "იაპონიაში ანიმეებისა და რობოტების სანახავად! 🇯🇵", countryId: "japan" },
          { textKa: "ინდოეთის ჯადოსნურ ტაძრებსა და სპილოებთან! 🇮🇳", countryId: "india" }
        ]
      }
    ]
  },
  india: {
    id: "india",
    nameKa: "ინდოეთი",
    nameEn: "India",
    capitalKa: "ნიუ-დელი",
    capitalEn: "New Delhi",
    flag: "🇮🇳",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ინდოეთი საოცარი ფერების, მხიარული სპილოებისა და ზღაპრული სასახლეების მხარეა! აქ გამოიგონეს იოგა და ჭადრაკი, ძალიან უყვართ სურნელოვანი სანელებლები და აქ ცხოვრობს დიდებული ბენგალური ვეფხვი!",
    landmarks: [
      {
        nameKa: "თაჯ-მაჰალი აგრაში",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მსოფლიოს ერთ-ერთი საოცრება, ულამაზესი თეთრი მარმარილოს სასახლე."
      },
      {
        nameKa: "ჰავა-მაჰალი (ქარების სასახლე) ჯაიპურში",
        image: "https://images.unsplash.com/photo-1477584308802-e4869d584289?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ვარდისფერი სასახლე ასობით პატარა სარკმლით, საიდანაც ნაზი სიო ქრის."
      }
    ],
    localFoodKa: "ინდური ნანი (თიხის ღუმელში გამომცხვარი პური) და სურნელოვანი ქარი! 🍛🫓",
    foodImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ინდოეთი",
    quiz: [
      {
        questionKa: "რომელი ულამაზესი თეთრი მარმარილოს სასახლეა ინდოეთის ყველაზე ცნობილი სიმბოლო?",
        choicesKa: ["თაჯ-მაჰალი", "პარიზის ეიფელის კოშკი", "დიდი კედელი"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი ცნობილი ინტელექტუალური სამაგიდო თამაში გამოიგონეს ძველად ინდოეთში?",
        choicesKa: ["ჭადრაკი", "ფეხბურთი", "კომპიუტერული თამაშები"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "საით მივდივართ საოცარი ინდოეთიდან?",
        choices: [
          { textKa: "ტაილანდში მხიარულ სპილოებთან სათამაშოდ! 🇹🇭", countryId: "thailand" },
          { textKa: "თბილ საქართველოში ხინკლის დასაგემოვნებლად! 🇬🇪", countryId: "georgia" }
        ]
      }
    ]
  },
  southkorea: {
    id: "southkorea",
    nameKa: "სამხრეთი კორეა",
    nameEn: "South Korea",
    capitalKa: "სეული",
    capitalEn: "Seoul",
    flag: "🇰🇷",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "სამხრეთ კორეა ძალიან განვითარებული და ჭკვიანი ქვეყანაა! აქ დაიბადა K-pop მუსიკა და უამრავი კომპიუტერული თამაში, ქუჩებში კი ყველგან შეხვდებით კეთილ რობოტებსა და ულამაზეს ტექნოლოგიურ პარკებს!",
    landmarks: [
      {
        nameKa: "კიონბოკუნის სამეფო სასახლე",
        image: "https://images.unsplash.com/photo-1538669715515-5e34743285cf?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძველი დიდებული სასახლე, სადაც ადამიანები ტრადიციული ფერადი კოსტიუმებით სეირნობენ."
      },
      {
        nameKa: "ნამსანის კოშკი სეულში",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მაღალი კოშკი მთაზე, სადაც შეყვარებულები ფერად ბოქლომებს ამაგრებენ."
      }
    ],
    localFoodKa: "კიმჩი (ცხარე დაწნილებული კომბოსტო) და ტკბილი კორეული ბარბექიუ! 🥬🥩",
    foodImage: "https://images.unsplash.com/photo-1583224964978-2257b960c3d3?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/სამხრეთი_კორეა",
    quiz: [
      {
        questionKa: "რომელი ენერგიული და მხიარული მუსიკალური ჟანრი დაიბადა სამხრეთ კორეაში?",
        choicesKa: ["K-pop მუსიკა", "ოპერა", "როკ-ენ-როლი"],
        correctIndex: 0
      },
      {
        questionKa: "რა ჰქვია კორეულ ტრადიციულ ცხარე კერძს, რომელიც კომბოსტოსგან მზადდება?",
        choicesKa: ["კიმჩი", "სუში", "პიცა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "კორეიდან სად წავიდეთ შემდეგ საოცრებაზე?",
        choices: [
          { textKa: "იაპონიაში სუპერ სწრაფ მატარებლებთან! 🇯🇵", countryId: "japan" },
          { textKa: "ულამაზეს სინგაპურში ხელოვნურ გიგანტურ ხეებთან! 🇸🇬", countryId: "singapore" }
        ]
      }
    ]
  },
  thailand: {
    id: "thailand",
    nameKa: "ტაილანდი",
    nameEn: "Thailand",
    capitalKa: "ბანგკოკი",
    capitalEn: "Bangkok",
    flag: "🇹🇭",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ტაილანდს „ღიმილების ქვეყანას“ უწოდებენ, რადგან აქ ძალიან თბილი და კეთილი ხალხი ცხოვრობს! აქ ბევრი ოქროსფერი ტაძარია, ტყეებში კი მეგობრული სპილოები ბინადრობენ, რომლებსაც წყლით თამაში გიჟივით უყვართ!",
    landmarks: [
      {
        nameKa: "დიდი სასახლე ბანგკოკში",
        image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოქროთი და კაშკაშა მოზაიკით მოპირკეთებული მეფეების ზღაპრული სასახლე."
      },
      {
        nameKa: "მცურავი ბაზრები",
        image: "https://images.unsplash.com/photo-1534008757030-27299c4371b6?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ფერადი ბაზრები, სადაც ხილსა და ნაყინს პირდაპირ პატარა ნავებიდან ყიდიან!"
      }
    ],
    localFoodKa: "პად ტაი (უგემრიელესი შემწვარი ატრია არაქისითა და ბოსტნეულით)! 🍜🥜",
    foodImage: "https://images.unsplash.com/photo-1626804475315-76dd297fa06e?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ტაილანდი",
    quiz: [
      {
        questionKa: "რა მეტსახელი აქვს ტაილანდს ადგილობრივი მოსახლეობის კეთილგანწყობის გამო?",
        choicesKa: ["ღიმილების ქვეყანა", "ყინულის ქვეყანა", "ქარების ქვეყანა"],
        correctIndex: 0
      },
      {
        questionKa: "სად ყიდიან ხილსა და ბოსტნეულს ტაილანდის უცნაურ ტრადიციულ ბაზრებში?",
        choicesKa: ["ნავებზე წყალში", "ხის კენწეროებზე", "მიწისქვეშა გვირაბებში"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ბანგკოკიდან საით გავაგრძელოთ მოგზაურობა?",
        choices: [
          { textKa: "ვიეტნამში ულამაზეს ოქროს ხიდზე სასეირნოდ! 🇻🇳", countryId: "vietnam" },
          { textKa: "კამკამა მალდივებზე თბილ ოკეანეში საცურაოდ! 🇲🇻", countryId: "maldives" }
        ]
      }
    ]
  },
  turkey: {
    id: "turkey",
    nameKa: "თურქეთი",
    nameEn: "Turkey",
    capitalKa: "ანკარა",
    capitalEn: "Ankara",
    flag: "🇹🇷",
    continentId: "asia",
    continentKa: "აზია", // Geographically spans Europe and Asia, classified under Asia for our main dataset
    funFactKa: "თურქეთი საოცარი ქვეყანაა, რომელიც ერთდროულად ორ კონტინენტზე - ევროპასა და აზიაში მდებარეობს! აქ უყვართ ტკბილი ჩაის სმა პატარა მინის ჭიქებიდან, ხოლო კაპადოკიაში ყოველ დილით ცაში ასობით ფერადი საჰაერო ბუშტი ფრინდება!",
    landmarks: [
      {
        nameKa: "აია-სოფიას ტაძარი სტამბოლში",
        image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძალიან ძველი და გრანდიოზული გუმბათოვანი ტაძარი ზღვის სანაპიროსთან."
      },
      {
        nameKa: "კაპადოკიის საჰაერო ბუშტების ხეობა",
        image: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი კლდოვანი ხეობა, სადაც დილით ცაში მრავალფეროვანი საჰაერო ბუშტები დაფრინავს."
      }
    ],
    localFoodKa: "თურქული ბაქლავა (ძალიან ტკბილი თაფლიანი ნუგბარი) და ნოყიერი ქაბაბი! 🥞🍯",
    foodImage: "https://images.unsplash.com/photo-1519674061596-f99cc256133f?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/თურქეთი",
    quiz: [
      {
        questionKa: "რომელ რეგიონში ფრინდება ყოველ დილით ასობით ფერადი ზღაპრული საჰაერო ბუშტი?",
        choicesKa: ["კაპადოკიაში", "საჰარაში", "ალპებში"],
        correctIndex: 0
      },
      {
        questionKa: "რა ჰქვია თურქულ საყვარელ ტკბილეულს, რომელიც თხილისა და თაფლისგან მზადდება?",
        choicesKa: ["ბაქლავა", "პიცა", "შოკოლადის ფილა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ისტორიული თურქეთიდან საით წავიდეთ?",
        choices: [
          { textKa: "ჩვენს თბილ სამშობლოში - საქართველოში! 🇬🇪", countryId: "georgia" },
          { textKa: "საბერძნეთში ოლიმპიური თამაშების სანახავად! 🇬🇷", countryId: "greece" }
        ]
      }
    ]
  },
  indonesia: {
    id: "indonesia",
    nameKa: "ინდონეზია",
    nameEn: "Indonesia",
    capitalKa: "ჯაკარტა",
    capitalEn: "Jakarta",
    flag: "🇮🇩",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ინდონეზია მსოფლიოში უდიდესი კუნძულოვანი ქვეყანაა, რომელიც 17 ათასზე მეტი კუნძულისგან შედგება! აქ მდებარეობს ჯადოსნური კუნძული ბალი და აქ ბინადრობს მსოფლიოში უდიდესი ხვლიკი - კომოდოს დრაკონი, რომელიც ნამდვილ ზღაპრულ ურჩხულს ჰგავს!",
    landmarks: [
      {
        nameKa: "ბორობუდურის გიგანტური ტაძარი",
        image: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უზარმაზარი უძველესი ქვის პირამიდა-ტაძარი, რომელიც გარშემორტყმულია ხშირი ჯუნგლებით."
      },
      {
        nameKa: "ბალის ულამაზესი ბრინჯის ტერასები",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მთის კალთებზე გაშენებული კაშკაშა მწვანე მინდვრები, რომლებიც საფეხურებს ჰგავს."
      }
    ],
    localFoodKa: "ნასი გორენგი (ინდონეზიური შემწვარი ბრინჯი კვერცხითა და სანელებლებით)! 🍚🍳",
    foodImage: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ინდონეზია",
    quiz: [
      {
        questionKa: "რომელი მსოფლიოში უდიდესი ხვლიკი ბინადრობს ინდონეზიის სპეციალურ კუნძულზე?",
        choicesKa: ["კომოდოს დრაკონი", "აფრიკული ნიანგი", "ქამელეონი"],
        correctIndex: 0
      },
      {
        questionKa: "დაახლოებით რამდენი კუნძულისგან შედგება ინდონეზია?",
        choicesKa: ["17 000-ზე მეტი", "მხოლოდ 5", "ზუსტად 100"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ეგზოტიკური ინდონეზიიდან საით გავფრინდეთ?",
        choices: [
          { textKa: "ავსტრალიაში საყვარელ კენგურუებთან! 🦘", countryId: "australia" },
          { textKa: "ფილიპინებში საოცარი შოკოლადის ბორცვების სანახავად! 🇵🇭", countryId: "philippines" }
        ]
      }
    ]
  },
  vietnam: {
    id: "vietnam",
    nameKa: "ვიეტნამი",
    nameEn: "Vietnam",
    capitalKa: "ჰანოი",
    capitalEn: "Hanoi",
    flag: "🇻🇳",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ვიეტნამი ცნობილია ულამაზესი მწვანე კლდეებით, რომლებიც პირდაპირ ზღვიდანაა აღმართული! აქ ადამიანები ატარებენ უცნაურ კონუსის ფორმის ჩალის ქუდებს, რათა მზისგან დაიცვან თავი, გადასაადგილებლად კი ყველაზე მეტად მოტოციკლები და ველოსიპედები უყვართ!",
    landmarks: [
      {
        nameKa: "ჰალონგის უბე",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ლურჯი ყურე, სადაც წყლიდან ათასობით საოცარი მწვანე კუნძული და კლდეა ამოზიდული."
      },
      {
        nameKa: "ოქროს ხიდი დანანგში",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ხიდი მთებში, რომელიც ორ გიგანტურ ქვის ხელს უჭირავს, თითქოს ღრუბლებში მიფრინავს!"
      }
    ],
    localFoodKa: "ფო (ცხელი ვიეტნამური წვნიანი ბრინჯის ატრიითა და მწვანილებით)! 🍜🌱",
    foodImage: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ვიეტნამი",
    quiz: [
      {
        questionKa: "რომელი ცნობილი ხიდია დანანგში, რომელსაც ორი გიგანტური ქვის ხელი უჭირავს?",
        choicesKa: ["ოქროს ხიდი", "ლონდონის ხიდი", "ოქროს კარიბჭე"],
        correctIndex: 0
      },
      {
        questionKa: "რა ფორმა აქვს ვიეტნამურ ტრადიციულ ჩალის ქუდს?",
        choicesKa: ["კონუსის ფორმა", "საჰაერო ბურთის ფორმა", "კვადრატის ფორმა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მწვანე ვიეტნამიდან საით გაფრინდებოდი?",
        choices: [
          { textKa: "ჩინეთში დიდი კედლის დასალაშქრად! 🇨🇳", countryId: "china" },
          { textKa: "ტაილანდში მცურავი ბაზრების სანახავად! 🇹🇭", countryId: "thailand" }
        ]
      }
    ]
  },
  saudiarabia: {
    id: "saudiarabia",
    nameKa: "საუდის არაბეთი",
    nameEn: "Saudi Arabia",
    capitalKa: "ერ-რიადი",
    capitalEn: "Riyadh",
    flag: "🇸🇦",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "საუდის არაბეთი ოქროსფერი ქვიშის უდაბნოებისა და ძალიან სწრაფი აქლემების სამშობლოა! აქ არის მსოფლიოში ყველაზე დიდი უწყვეტი ქვიშიანი უდაბნო, და შენდება საოცარი მომავლის ქალაქები, სადაც რობოტები იმუშავებენ!",
    landmarks: [
      {
        nameKa: "ჰეგრა (მადაინ-სალიჰი)",
        image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტურ ერთიანი კლდეების შუაგულში გამოკვეთილი უძველესი საიდუმლო სასახლეები."
      },
      {
        nameKa: "კინგდომ ცენტრი რიადში",
        image: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი თანამედროვე ცათამბჯენი, რომელსაც თავზე ცაში გახსნილი ხიდი აქვს."
      }
    ],
    localFoodKa: "კაბსა (სურნელოვანი ბრინჯი სპეციალური ხორცითა და ქიშმიშით) 🍛🥜",
    foodImage: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/საუდის_არაბეთი",
    quiz: [
      {
        questionKa: "რომელ ცხოველებს მიიჩნევენ უდაბნოს საუკეთესო მოგზაურებად საუდის არაბეთში?",
        choicesKa: ["აქლემებს", "პინგვინებს", "თეთრ დათვებს"],
        correctIndex: 0
      },
      {
        questionKa: "რა ფერისაა საუდის არაბეთის ეროვნული დროშა?",
        choicesKa: ["მწვანე", "წითელი", "ცისფერი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "უდაბნოს მხარიდან სად წავიდეთ?",
        choices: [
          { textKa: "დუბაიში მსოფლიოს ყველაზე მაღალი კოშკის სანახავად! 🇦🇪", countryId: "uae" },
          { textKa: "ეგვიპტეში გიგანტური პირამიდების საიდუმლოების გასაგებად! 🇪🇬", countryId: "egypt" }
        ]
      }
    ]
  },
  uae: {
    id: "uae",
    nameKa: "არაბთა გაერთიანებული საამიროები",
    nameEn: "United Arab Emirates",
    capitalKa: "აბუ-დაბი",
    capitalEn: "Abu Dhabi",
    flag: "🇦🇪",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "დუბაიში მდებარეობს მსოფლიოში ყველაზე მაღალი ცათამბჯენი ბურჯ ხალიფა, რომელიც ღრუბლებსაც კი სცილდება! აქ არის ხელოვნური პალმის ფორმის კუნძულები და ნამდვილი თოვლიანი სათხილამურო პარკიც კი, რომელიც უზარმაზარ სავაჭრო ცენტრშია მოწყობილი!",
    landmarks: [
      {
        nameKa: "ბურჯ ხალიფა დუბაიში",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ცათამბჯენი, რომელიც ნემსივითაა ატყორცნილი ცაში და ყველაზე მაღალია დედამიწაზე!"
      },
      {
        nameKa: "პალმა ჯუმეირას კუნძული",
        image: "https://images.unsplash.com/photo-1526481280693-3bfa75fc1692?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოკეანეში ქვიშით აშენებული გიგანტური ხელოვნური კუნძული, რომელსაც პალმის ხის ფორმა აქვს."
      }
    ],
    localFoodKa: "ლუკაიმატი (ხრაშუნა ტკბილი ფუნთუშები ფინიკის სიროფით) 🍩🍯",
    foodImage: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/არაბთა_გაერთიანებული_საამიროები",
    quiz: [
      {
        questionKa: "რა ჰქვია მსოფლიოში ყველაზე მაღალ შენობას, რომელიც დუბაიში დგას?",
        choicesKa: ["ბურჯ ხალიფა", "ეიფელის კოშკი", "ბიგ ბენი"],
        correctIndex: 0
      },
      {
        questionKa: "რა უცნაური ფორმა აქვს დუბაის ერთ-ერთ უდიდეს ხელოვნურ კუნძულს?",
        choicesKa: ["პალმის ხის ფორმა", "ძაღლის ფორმა", "თვითმფრინავის ფორმა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მომავლის ქალაქებიდან სად გავფრინდეთ?",
        choices: [
          { textKa: "ინდოეთში თაჯ-მაჰალის სანახავად! 🇮🇳", countryId: "india" },
          { textKa: "თურქეთში ფერადი საჰაერო ბუშტების საყურებლად! 🇹🇷", countryId: "turkey" }
        ]
      }
    ]
  },
  singapore: {
    id: "singapore",
    nameKa: "სინგაპური",
    nameEn: "Singapore",
    capitalKa: "სინგაპური",
    capitalEn: "Singapore",
    flag: "🇸🇬",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "სინგაპური არის პატარა კუნძული-ქალაქი, სადაც უამრავი მომავლის ტექნოლოგიაა! აქ ააშენეს უზარმაზარი ხელოვნური „სუპერ-ხეები“, რომლებიც ღამით ფერადად ანათებენ და მუსიკას უკრავენ, ასევე მსოფლიოში უდიდესი შიდა ჩანჩქერი აეროპორტში!",
    landmarks: [
      {
        nameKa: "ყურის ბაღები (Gardens by the Bay)",
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მომავლის პარკი უზარმაზარი რკინის ხეებით, რომლებიც მცენარეებითაა დაფარული და ღამით ანათებს."
      },
      {
        nameKa: "ჯოულის აეროპორტის ტყე-ჩანჩქერი",
        image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უშუალოდ აეროპორტის შუაგულში მოწყობილი ნამდვილი ტყე გიგანტური მინის ჩანჩქერით!"
      }
    ],
    localFoodKa: "სინგაპურული ქოქოსის წვნიანი ლაკსა! 🍜🥥",
    foodImage: "https://images.unsplash.com/photo-1594756202469-9ff9799a2e4e?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/სინგაპური",
    quiz: [
      {
        questionKa: "რა სახის უზარმაზარი ხელოვნური მწვანე კონსტრუქციები ანათებს ღამით სინგაპურში?",
        choicesKa: ["სუპერ-ხეები", "რკინის რობოტები", "ჟირაფების ქანდაკებები"],
        correctIndex: 0
      },
      {
        questionKa: "სად მდებარეობს სინგაპურის საოცარი 40-მეტრიანი შიდა ჩანჩქერი?",
        choicesKa: ["აეროპორტის შენობაში", "სკოლის საკლასო ოთახში", "მიწისქვეშა მეტროში"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მომავლის სინგაპურიდან საით გავაგრძელოთ გზა?",
        choices: [
          { textKa: "სამხრეთ კორეაში K-pop-ის სამყაროში! 🇰🇷", countryId: "southkorea" },
          { textKa: "ინდონეზიაში კომოდოს აზვიადებულ დრაკონებთან! 🇮🇩", countryId: "indonesia" }
        ]
      }
    ]
  },
  israel: {
    id: "israel",
    nameKa: "ისრაელი",
    nameEn: "Israel",
    capitalKa: "იერუსალიმი",
    capitalEn: "Jerusalem",
    flag: "🇮🇱",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ისრაელი წარმოუდგენელი ისტორიის მქონე ქვეყანაა, სადაც მდებარეობს მსოფლიოში ყველაზე მლაშე ტბა - მკვდარი ზღვა! ამ ზღვაში იმდენი მარილია, რომ მასში ჩაძირვა შეუძლებელია, შეგიძლიათ პირდაპირ წყლის ზედაპირზე იწვეთ და გაზეთი იკითხოთ!",
    landmarks: [
      {
        nameKa: "იერუსალიმის ძველი ქალაქი",
        image: "https://images.unsplash.com/photo-1541121045-31ce1d7b32f9?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ძველი ქვის გალავანი და უძველესი ტაძრები, რომლებსაც ათასობით წლის ისტორია აქვთ."
      },
      {
        nameKa: "მკვდარი ზღვა",
        image: "https://images.unsplash.com/photo-1551044434-60c7f21f1589?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მსოფლიოში ყველაზე მლაშე ტბა, სადაც წყალზე წოლა ძალიან მარტივია."
      }
    ],
    localFoodKa: "ხრაშუნა ფალაფელი (მუხუდოს ბურთულები) და ნაზი ჰუმუსი! 🧆🌾",
    foodImage: "https://images.unsplash.com/photo-1547058886-af77813a401d?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ისრაელი",
    quiz: [
      {
        questionKa: "რატომ არის მკვდარ ზღვაში ცურვა ასეთი მარტივი და რატომ არ იძირებიან მასში?",
        choicesKa: ["წყალში ძალიან ბევრი მარილია", "წყალი გაყინულია", "სპეციალური რობოტები გვაკავებენ"],
        correctIndex: 0
      },
      {
        questionKa: "რა ჰქვია მუხუდოსგან დამზადებულ ცნობილ ისრაელურ ნაზ კერძს, რომელსაც პურთან მიირთმევენ?",
        choicesKa: ["პიცა", "ჰუმუსი", "ნაყინი"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "საოცარი ისრაელიდან საით წავიდეთ?",
        choices: [
          { textKa: "თურქეთში ტკბილი ბაქლავების დასაგემოვნებლად! 🇹🇷", countryId: "turkey" },
          { textKa: "ხორვატიაში ჩანჩქერების ეროვნულ პარკში! 🇭🇷", countryId: "croatia" }
        ]
      }
    ]
  },
  mongolia: {
    id: "mongolia",
    nameKa: "მონღოლეთი",
    nameEn: "Mongolia",
    capitalKa: "ულან-ბატორი",
    capitalEn: "Ulaanbaatar",
    flag: "🇲🇳",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "მონღოლეთი უზარმაზარი მწვანე ველების - სტეპების ქვეყანაა, სადაც დღემდე ბევრი ადამიანი ცხოვრობს ტრადიციულ მრგვალ კარვებში, რომლებსაც იურტას უწოდებენ! აქ ბავშვები ცხენზე ჯირითს ძალიან ადრეულ ასაკში სწავლობენ.",
    landmarks: [
      {
        nameKa: "ჩინგიზ-ყაენის გიგანტური ძეგლი",
        image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მსოფლიოში ყველაზე გიგანტური ცხენზე ამხედრებული რკინის ქანდაკება შუა მწვანე მინდორში!"
      },
      {
        nameKa: "გობის უდაბნო",
        image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უზარმაზარი ქვიშის გორები, სადაც ორკუზიანი აქლემები ცხოვრობენ."
      }
    ],
    localFoodKa: "მონღოლური ბუუზი (ორთქლზე მოხარშული დიდი ხორცის კვერები) 🥟",
    foodImage: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/მონღოლეთი",
    quiz: [
      {
        questionKa: "როგორ ეწოდება მონღოლთა ტრადიციულ მრგვალ საოჯახო თეთრ კარვებს?",
        choicesKa: ["იურტა", "ცათამბჯენი", "ციხესიმაგრე"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი შინაური ცხოველია მონღოლების ყველაზე საყვარელი მეგობარი და დამხმარე სტეპებში?",
        choicesKa: ["ცხენი", "აქლემი", "ჟირაფი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მონღოლეთის სტეპებიდან სად გავემგზავროთ?",
        choices: [
          { textKa: "ჩინეთში პანდებისა და დიდი კედლის საყურებლად! 🇨🇳", countryId: "china" },
          { textKa: "ყაზახეთში კოსმოდრომის სანახავად! 🇰🇿", countryId: "kazakhstan" }
        ]
      }
    ]
  },
  kazakhstan: {
    id: "kazakhstan",
    nameKa: "ყაზახეთი",
    nameEn: "Kazakhstan",
    capitalKa: "ასტანა",
    capitalEn: "Astana",
    flag: "🇰🇿",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ყაზახეთი მსოფლიოში უდიდესი ქვეყანაა, რომელსაც ზღვაზე გასასვლელი არ აქვს! აქ მდებარეობს ბაიკონურის კოსმოდრომი, საიდანაც კოსმოსში პირველი ადამიანი - იური გაგარინი და პირველი რაკეტები გაფრინდნენ!",
    landmarks: [
      {
        nameKa: "ბაიტერეკის კოშკი ასტანაში",
        image: "https://images.unsplash.com/photo-1549405166-5121b6d089ec?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი კოშკი, რომელსაც თავზე გიგანტური ოქროს ბურთი აქვს მოთავსებული."
      },
      {
        nameKa: "ჩარინის წითელი კანიონი",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "წითელი ფერადი კლდეების ხეობა, რომელიც ძალიან ჰგავს ამერიკის დიდ კანიონს!"
      }
    ],
    localFoodKa: "ყაზახური ბაურსაკები (ოქროსფერი შემწვარი ჰაეროვანი ფუნთუშები) 🥯",
    foodImage: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ყაზახეთი",
    quiz: [
      {
        questionKa: "რა უნიკალური კოსმოსური ადგილი მდებარეობს ყაზახეთში, საიდანაც რაკეტები მიფრინავენ?",
        choicesKa: ["ბაიკონურის კოსმოდრომი", "ეიფელის კოშკი", "დისნეილენდის ატრაქციონი"],
        correctIndex: 0
      },
      {
        questionKa: "რა ახურავს თავზე ასტანის ცნობილ ბაიტერეკის კოშკს?",
        choicesKa: ["დიდი ოქროს ბურთი", "მფრინავი თეფში", "საათი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მშვენიერი ყაზახეთიდან სად წავიდეთ?",
        choices: [
          { textKa: "საქართველოში ჩვენს საოცარ კავკასიონის მთებში! 🇬🇪", countryId: "georgia" },
          { textKa: "მონღოლეთში ცხენებით სასეირნოდ! 🇲🇳", countryId: "mongolia" }
        ]
      }
    ]
  },
  maldives: {
    id: "maldives",
    nameKa: "მალდივის კუნძულები",
    nameEn: "Maldives",
    capitalKa: "მალე",
    capitalEn: "Malé",
    flag: "🇲🇻",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "მალდივები მსოფლიოში ყველაზე ბრტყელი ქვეყანაა, რომელიც თბილ ინდოეთის ოკეანეშია გაბნეული! აქ წყალი ისეთი სუფთა და კამკამაა, რომ ნავიდანაც კი მშვენივრად ჩანს ფერადი თევზები და ზღვის კუები, რომლებიც დაცურავენ!",
    landmarks: [
      {
        nameKa: "წყალზე აშენებული კოტეჯები",
        image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ხის პატარა კოტეჯები, რომლებიც პირდაპირ თბილ წყალში დგას და ხიდად უკავშირდება ერთმანეთს."
      },
      {
        nameKa: "თეთრი ქვიშის პლაჟები",
        image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცრად თეთრი ქვიშის პლაჟები ზურმუხტისფერი პალმებით."
      }
    ],
    localFoodKa: "ახალი ქოქოსი და გემრიელი თევზის კერძები! 🥥🐟",
    foodImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/მალდივის_კუნძულები",
    quiz: [
      {
        questionKa: "რომელ ოკეანეში მდებარეობს მალდივის ულამაზესი კუნძულების ჯგუფი?",
        choicesKa: ["ინდოეთის ოკეანეში", "ყინულოვან ოკეანეში", "მარიანას ღრმულში"],
        correctIndex: 0
      },
      {
        questionKa: "რა ფერისაა მალდივის ულამაზესი სანაპიროების ქვიშა?",
        choicesKa: ["თეთრი", "შავი", "წითელი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მალდივის სამოთხიდან სად გავცუროთ?",
        choices: [
          { textKa: "ტაილანდში ოქროს ტაძრების სანახავად! 🇹🇭", countryId: "thailand" },
          { textKa: "შრი-ლანკაში სპილოების ველურ პარკში! 🇱🇰", countryId: "srilanka" }
        ]
      }
    ]
  },
  philippines: {
    id: "philippines",
    nameKa: "ფილიპინები",
    nameEn: "Philippines",
    capitalKa: "მანილა",
    capitalEn: "Manila",
    flag: "🇵🇭",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "ფილიპინები ცნობილია საოცარი ბუნებრივი მოვლენით - „შოკოლადის ბორცვებით“! ეს არის ათასზე მეტი მრგვალი მთა, რომლებიც მშრალ სეზონზე ყავისფერდება და ზუსტად გიგანტურ შოკოლადის ტრიუფელებს ჰგავს!",
    landmarks: [
      {
        nameKa: "შოკოლადის ბორცვები ბოჰოლში",
        image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მრგვალი მწვანე ბორცვები, რომლებიც მზეზე ყავისფერდება და ტკბილი შოკოლადებივით გამოიყურება."
      },
      {
        nameKa: "ელ-ნიდოს ლაგუნები",
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ოკეანესგან გამოყოფილი წყნარი წყლები, სადაც კლდეებს შორის პატარა ნავებით ცურავენ."
      }
    ],
    localFoodKa: "ადობო (ნივრითა და სოიოს სოუსით მოთუშული გემრიელი ქათმის ხორცი)! 🍗🍛",
    foodImage: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ფილიპინები",
    quiz: [
      {
        questionKa: "რომელ ტკბილეულს ჰგავს ბოჰოლის კუნძულზე აღმართული ცნობილი ყავისფერი ბორცვები?",
        choicesKa: ["შოკოლადებს", "ვაფლებს", "მარმელადებს"],
        correctIndex: 0
      },
      {
        questionKa: "რა ჰქვია ფილიპინების მშვენიერ დედაქალაქს?",
        choicesKa: ["მანილა", "ტოკიო", "ვენა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ტროპიკული ფილიპინებიდან სად გავაგრძელოთ გზა?",
        choices: [
          { textKa: "ინდონეზიაში გიგანტური ბალის ტერასების სანახავად! 🇮🇩", countryId: "indonesia" },
          { textKa: "იაპონიაში საყვარელი პოკემონების მხარეში! 🇯🇵", countryId: "japan" }
        ]
      }
    ]
  },
  srilanka: {
    id: "srilanka",
    nameKa: "შრი-ლანკა",
    nameEn: "Sri Lanka",
    capitalKa: "კოლომბო",
    capitalEn: "Colombo",
    flag: "🇱🇰",
    continentId: "asia",
    continentKa: "აზია",
    funFactKa: "შრი-ლანკას „ინდოეთის ოკეანის ცრემლს“ უწოდებენ რუკაზე მისი წვეთისებური ფორმის გამო! ეს არის აყვავებული ჩაის პლანტაციების ქვეყანა, სადაც ბინადრობს უამრავი ველური სპილო და ჯუნგლების მაიმუნი!",
    landmarks: [
      {
        nameKa: "სიგირიას ლომის კლდე",
        image: "https://images.unsplash.com/photo-1588598130782-690a298573fc?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური ქვის კლდე, რომლის თავზეც ძველად მეფეთა ციხესიმაგრე და სახლი იყო გაშენებული."
      },
      {
        nameKa: "ცხრათაღიანი ხიდი ელაში",
        image: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი ქვის სამატარებლო ხიდი, რომელიც პირდაპირ მწვანე ჯუნგლებსა და ჩაის ბაღებში გადის."
      }
    ],
    localFoodKa: "შრი-ლანკური ქოქოსის როტი და სურნელოვანი ჩაი! 🥥☕",
    foodImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/შრი-ლანკა",
    quiz: [
      {
        questionKa: "რომელ ფორმას ჰგავს კუნძული შრი-ლანკა რუკაზე, რის გამოც მას სპეციალურ სახელს უწოდებენ?",
        choicesKa: ["ცრემლის/წვეთის ფორმას", "კვადრატს", "ვარსკვლავის ფორმას"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი ცნობილი დიდი ძუძუმწოვარი ცხოველის ველური პარკებითაა მდიდარი კუნძული?",
        choicesKa: ["სპილოების", "კენგურუების", "პინგვინების"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ჯუნგლებით მდიდარი შრი-ლანკიდან საით წავიდეთ?",
        choices: [
          { textKa: "ინდოეთში თაჯ-მაჰალის სანახავად! 🇮🇳", countryId: "india" },
          { textKa: "მალდივების თეთრი ქვიშის სანაპიროებზე! 🇲🇻", countryId: "maldives" }
        ]
      }
    ]
  },

  // --- AFRICA ---
  egypt: {
    id: "egypt",
    nameKa: "ეგვიპტე",
    nameEn: "Egypt",
    capitalKa: "კაირო",
    capitalEn: "Cairo",
    flag: "🇪🇬",
    continentId: "africa",
    continentKa: "აფრიკა",
    funFactKa: "ეგვიპტე უძველესი საიდუმლოებების მხარეა. აქ აშენებდნენ გიგანტურ პირამიდებს, წერდნენ ნახატებით - იეროგლიფებით და ინახავდნენ საგანძურებს ოქროს სარკოფაგებში!",
    landmarks: [
      {
        nameKa: "გიზის დიდი პირამიდები",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ათასობით წლის წინ აშენებული გიგანტური ქვის სამკუთხა შენობები."
      },
      {
        nameKa: "დიდი სფინქსი",
        image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საიდუმლო ქანდაკება, რომელსაც აქვს ლომის ტანი და ადამიანის თავი!"
      }
    ],
    localFoodKa: "კოშარი (ბრინჯი, მაკარონი და ოსპი ერთად უცნაურ გემრიელ სოუსში)!",
    foodImage: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ეგვიპტე",
    quiz: [
      {
        questionKa: "რომელ გეომეტრიულ ფორმას ჰგავს ეგვიპტის უძველესი ნაგებობები?",
        choicesKa: ["წრეს", "პირამიდას/სამკუთხედს", "ოთხკუთხედს"],
        correctIndex: 1
      },
      {
        questionKa: "რა ფორმა აქვს დიდი სფინქსის ქანდაკების ტანს?",
        choicesKa: ["ლომის ტანი", "ვეშაპის ტანი", "ფრინველის ფრთები"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "კლეოპატრას ქვეყანა ვნახეთ! ახლა სად წავიდეთ?",
        choices: [
          { textKa: "კენიის ველურ სავანაში საფარიზე! 🦁", countryId: "kenya" },
          { textKa: "იტალიაში გემრიელი პიცის საჭმელად! 🍕", countryId: "italy" }
        ]
      }
    ]
  },
  kenya: {
    id: "kenya",
    nameKa: "კენია",
    nameEn: "Kenya",
    capitalKa: "ნაირობი",
    capitalEn: "Nairobi",
    flag: "🇰🇪",
    continentId: "africa",
    continentKa: "აფრიკა",
    funFactKa: "კენიაში გადაიღეს ყველაზე საყვარელი მულტფილმის - „მეფე ლომის“ (სიმბას) რეალური სცენები! აქ ცხოვრობენ დედამიწის ყველაზე სწრაფი ცხოველები - ავაზები და უზარმაზარი კეთილი სპილოები.",
    landmarks: [
      {
        nameKa: "მასაი-მარას ეროვნული პარკი",
        image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უზარმაზარი ყვითელი მინდორი, სადაც თავისუფლად სეირნობენ ზებრები და ჟირაფები!"
      },
      {
        nameKa: "ნაირობის ჟირაფების ცენტრი",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ადგილი, სადაც შეგიძლია ხელიდან აჭამო ხილი ძალიან გრძელკისრიან მხიარულ ჟირაფებს!"
      }
    ],
    localFoodKa: "უგალი (სიმინდისგან დამზადებული ნაზი ფაფა, რომელსაც ხელით მოსინჯავენ)!",
    foodImage: "https://images.unsplash.com/photo-1534080391025-a77bde187373?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/კენია",
    quiz: [
      {
        questionKa: "რომელი ცნობილი მულტფილმი შეიქმნა კენიის ბუნების ინსპირაციით?",
        choicesKa: ["მეფე ლომი", "ყინულის საუკუნე", "შრეკი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ველური ცხოველები ვნახეთ! ახლა სად წავიდეთ?",
        choices: [
          { textKa: "საფრანგეთში ეიფელის კოშკის ნათებაში! 🇫🇷", countryId: "france" },
          { textKa: "ბრაზილიის ჯუნგლებში მაიმუნებთან სათამაშოდ! 🇧🇷", countryId: "brazil" }
        ]
      }
    ]
  },

  // --- NORTH AMERICA ---
  usa: {
    id: "usa",
    nameKa: "აშშ",
    nameEn: "United States",
    capitalKa: "ვაშინგტონი",
    capitalEn: "Washington, D.C.",
    flag: "🇺🇸",
    continentId: "northamerica",
    continentKa: "ჩრდილოეთ ამერიკა",
    funFactKa: "ამერიკაში მდებარეობს მსოფლიოში ყველაზე დიდი და მხიარული პარკი - დისნეილენდი, სადაც მიკი მაუსი და მისი მეგობრები გელოდებიან! ასევე, ჰოლივუდი, სადაც იქმნება შენი საყვარელი ფილმები.",
    landmarks: [
      {
        nameKa: "თავისუფლების ქანდაკება",
        image: "https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უზარმაზარი მწვანე ქალი ნიუ-იორკის ყურეში, რომელსაც ცეცხლმოკიდებული ჩირაღდანი უჭირავს."
      },
      {
        nameKa: "ოქროს კარიბჭის ხიდი",
        image: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური წითელი ხიდი, რომელიც ხშირად ნისლშია გახვეული."
      },
      {
        nameKa: "დიდი კანიონი",
        image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "წითელი ფერადი კლდეების ხეობა, სადაც მდინარე მიედინება."
      }
    ],
    localFoodKa: "ამერიკული ბურგერი, კარტოფილი ფრი და ვაშლის ღვეზელი! 🍔🥧",
    foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/აშშ",
    quiz: [
      {
        questionKa: "რომელი მხიარული გასართობი პარკი მდებარეობს აშშ-ში, სადაც მიკი მაუსის სახლია?",
        choicesKa: ["ლეგოლენდი", "დისნეილენდი", "აკვაპარკი"],
        correctIndex: 1
      },
      {
        questionKa: "რა უჭირავს ხელში თავისუფლების დიდ ქანდაკებას ნიუ-იორკში?",
        choicesKa: ["ტკბილი ნაყინი", "ანთებული ჩირაღდანი", "საფრენი აპარატი"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ცათამბჯენები ძალიან დიდია! საით მივდივართ?",
        choices: [
          { textKa: "კანადაში, სადაც საყვარელი თახვები ცხოვყოფენ! 🇨🇦", countryId: "canada" },
          { textKa: "მექსიკაში, გემრიელი ტაკოს ქვეყანაში! 🇲🇽", countryId: "mexico" }
        ]
      }
    ]
  },
  canada: {
    id: "canada",
    nameKa: "კანადა",
    nameEn: "Canada",
    capitalKa: "ოტავა",
    capitalEn: "Ottawa",
    flag: "🇨🇦",
    continentId: "northamerica",
    continentKa: "ჩრდილოეთ ამერიკა",
    funFactKa: "კანადა ძალიან თოვლიანი და ლამაზი ქვეყანაა! აქ აქვთ ნეკერჩხლის ფოთლის წვენი - ტკბილი სიროფი, რომელსაც დილით ბლინებზე ასხამენ და უგემრიელესად მიირთმევენ.",
    landmarks: [
      {
        nameKa: "ნიაგარის ჩანჩქერი",
        image: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მსოფლიოში ერთ-ერთი ყველაზე ხმაურიანი და დიდი წყლის ჩანჩქერი!"
      },
      {
        nameKa: "ლურჯი ლუიზას ტბა",
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მთებს შორის გაშლილი სარკესავით ლურჯი ულამაზესი ტბა."
      }
    ],
    localFoodKa: "ბლინები ნეკერჩხლის ტკბილი სიროფით! 🥞🍯",
    foodImage: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/კანადა",
    quiz: [
      {
        questionKa: "რომელი ხის ფოთოლია დახატული კანადის ეროვნულ დროშაზე?",
        choicesKa: ["ნეკერჩხლის ფოთოლი", "ნაძვის ხე", "მუხის ფოთოლი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "კანადიდან საით მივდივართ, ამაყად მქროლავო ჩანჩქერებიდან?",
        choices: [
          { textKa: "ამერიკის დისნეილენდის პარკში! 🇺🇸", countryId: "usa" },
          { textKa: "კუბის მუსიკალურ, მზიან კუნძულზე! 🇨🇺", countryId: "cuba" }
        ]
      }
    ]
  },
  mexico: {
    id: "mexico",
    nameKa: "მექსიკა",
    nameEn: "Mexico",
    capitalKa: "მეხიკო",
    capitalEn: "Mexico City",
    flag: "🇲🇽",
    continentId: "northamerica",
    continentKa: "ჩრდილოეთ ამერიკა",
    funFactKa: "მექსიკა ძალიან ხალისიანი, ფერადი და მუსიკალური ქვეყანაა! აქედან მოდის უგემრიელესი შოკოლადი, ცხოვრობენ საყვარელი პატარა ჩიხუახუა ძაღლები და აქ ააშენეს დიდებული ქვის პირამიდები!",
    landmarks: [
      {
        nameKa: "ჩიჩენ-იცა",
        image: "https://images.unsplash.com/photo-1518638150341-f706e86654de?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მაიას ტომის უძველესი საფეხუროვანი პირამიდა შუა ჯუნგლებში."
      },
      {
        nameKa: "კაბო-სან-ლუკასი",
        image: "https://images.unsplash.com/photo-1516813989145-73f1a8e1703f?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი სანაპირო და კლდოვანი თაღი ოკეანეში, სადაც ვეშაპები დაცურავენ!"
      }
    ],
    localFoodKa: "მექსიკური ტაკო (ხრაშუნა სიმინდის ფირფიტა ყველითა და ხორცით) და ტკბილი ჩუროსი! 🌮🍩",
    foodImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/მექსიკა",
    quiz: [
      {
        questionKa: "რომელი მსოფლიოში საყვარელი ტკბილეული მოდის თავდაპირველად მექსიკიდან?",
        choicesKa: ["შოკოლადი", "ნაყინი", "ჟელატინის დათუნიები"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი ძველი ტომის უზარმაზარი პირამიდა მდებარეობს ჩიჩენ-იცაში?",
        choicesKa: ["მაიას ტომის", "ეგვიპტელი ფარაონების", "კოსმონავტების"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მექსიკიდან საით გავემგზავროთ?",
        choices: [
          { textKa: "კანადის ნეკერჩხლებისა და თახვების სანახავად! 🇨🇦", countryId: "canada" },
          { textKa: "კუბაში კარიბის ზღვის კოცონთან საცეკვაოდ! 🇨🇺", countryId: "cuba" }
        ]
      }
    ]
  },
  cuba: {
    id: "cuba",
    nameKa: "კუბა",
    nameEn: "Cuba",
    capitalKa: "ჰავანა",
    capitalEn: "Havana",
    flag: "🇨🇺",
    continentId: "northamerica",
    continentKa: "ჩრდილოეთ ამერიკა",
    funFactKa: "კუბა ოკეანეში გაშლილი ულამაზესი მწვანე კუნძულია, სადაც მუდამ ჟღერს მხიარული მუსიკა და ქუჩებში ფერადი ძველებური რეტრო მანქანები დადიან!",
    landmarks: [
      {
        nameKa: "ძველი ჰავანას ქუჩები",
        image: "https://images.unsplash.com/photo-1500043204644-7686281a6c52?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ქუჩები ფერადი სახლებით და კლასიკური რეტრო მანქანებით."
      },
      {
        nameKa: "ვარადეროს სანაპირო",
        image: "https://images.unsplash.com/photo-1563824443-1b222615d996?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "თეთრი ქვიშის სანაპირო კამკამა ლურჯი წყლით."
      }
    ],
    localFoodKa: "კუბური ტრადიციული ბრინჯი შავი ლობიოთი და ტკბილი ბანანები! 🍛🍌",
    foodImage: "https://images.unsplash.com/photo-1534080391025-a77bde187373?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/კუბა",
    quiz: [
      {
        questionKa: "რა სახის უცნაური ძველებური რეტრო ნივთებია კუბის ქუჩებში ყველაზე პოპულარული?",
        choicesKa: ["მანქანები", "ტელეფონები", "საათები"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მუსიკალური კუბიდან საით წავიდეთ?",
        choices: [
          { textKa: "ამერიკის შეერთებულ შტატებში - თავისუფლების ქანდაკებასთან! 🇺🇸", countryId: "usa" },
          { textKa: "კოსტა-რიკაში ზარმაცების სანახავად! 🇨🇷", countryId: "costarica" }
        ]
      }
    ]
  },
  costarica: {
    id: "costarica",
    nameKa: "კოსტა-რიკა",
    nameEn: "Costa Rica",
    capitalKa: "სან-ხოსე",
    capitalEn: "San José",
    flag: "🇨🇷",
    continentId: "northamerica",
    continentKa: "ჩრდილოეთ ამერიკა",
    funFactKa: "კოსტა-რიკა ნამდვილი მწვანე სამოთხეა! აქ ცხოვრობს მსოფლიოში ყველაზე მშვიდი და საყვარელი ცხოველი - ზარმაცა, რომელსაც ხეებზე ძილი უყვარს, და ფერადი ტუკანი ფრინველები!",
    landmarks: [
      {
        nameKa: "მანუელ ანტონიოს პარკი",
        image: "https://images.unsplash.com/photo-1548946122-d7f02ca14777?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ტროპიკული ტყე, სადაც მაიმუნები და ზარმაცები პირდაპირ პლაჟზე დადიან!"
      },
      {
        nameKa: "არენალის ვულკანი",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "იდეალური კონუსის ფორმის მქონე ვულკანი, რომელიც მწვანე ხეებიდან იზიდება."
      }
    ],
    localFoodKa: "გალო პინტო (ტრადიციული ბრინჯი და ლობიო ტკბილ ბანანთან ერთად)! 🍛🍌",
    foodImage: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/კოსტა-რიკა",
    quiz: [
      {
        questionKa: "რომელი ძალიან ნელი და საყვარელი ცხოველია კოსტა-რიკის ერთ-ერთი სიმბოლო?",
        choicesKa: ["ზარმაცა", "კენგურუ", "ჩიტა"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ამ მწვანე ოაზისიდან საით წავიდეთ?",
        choices: [
          { textKa: "მექსიკაში გემრიელი ტაკოს დასაგემოვნებლად! 🇲🇽", countryId: "mexico" },
          { textKa: "კოლომბიაში - სამხრეთ ამერიკის კარიბჭესთან! 🇨🇴", countryId: "colombia" }
        ]
      }
    ]
  },

  // --- SOUTH AMERICA ---
  brazil: {
    id: "brazil",
    nameKa: "ბრაზილია",
    nameEn: "Brazil",
    capitalKa: "ბრაზილია",
    capitalEn: "Brasilia",
    flag: "🇧🇷",
    continentId: "southamerica",
    continentKa: "სამხრეთ ამერიკა",
    funFactKa: "ბრაზილია ცნობილია ფეხბურთით, კაშკაშა კოსტიუმებიანი კარნავალებით, და აქ მდებარეობს დედამიწის უდიდესი ტროპიკული ტყე - ამაზონი, სადაც ათასნაირი ფერადი თუთიყუში და მაიმუნი ცხოვრობს!",
    landmarks: [
      {
        nameKa: "ქრისტეს დიდი ქანდაკება",
        image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "გიგანტური თეთრი ქანდაკება მაღალ მთაზე, რომელიც ქალაქ რიოს ეხუტება."
      },
      {
        nameKa: "ამაზონის ჯუნგლები",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მწვანე და ხშირი ტყე, სადაც იდუმალი მდინარეები მიედინება."
      }
    ],
    localFoodKa: "ფეიჟოადა (გემრიელი შავი ლობიო სპეციალური ბრინჯით)!",
    foodImage: "https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ბრაზილია",
    quiz: [
      {
        questionKa: "რომელი უდიდესი და ყველაზე მწვანე ჯუნგლები მდებარეობს ბრაზილიაში?",
        choicesKa: ["ამაზონის ჯუნგლები", "აფრიკის უდაბნო", "ციმბირის ტყე"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი სპორტის თამაში უყვართ ყველაზე მეტად ბრაზილიელ ბავშვებს?",
        choicesKa: ["ყინულის ჰოკეი", "ფეხბურთი", "თხილამურები"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "რიოდან სად წავიდეთ შემდეგ საოცრებაზე, ჩემო მეგობარო?",
        choices: [
          { textKa: "არგენტინაში, ფეხბურთისა და ტანგოს სამშობლოში! 🇦🇷", countryId: "argentina" },
          { textKa: "პერუში, იდუმალი მაჩუ-პიკჩუს დასალაშქრად! 🇵🇪", countryId: "peru" }
        ]
      }
    ]
  },
  argentina: {
    id: "argentina",
    nameKa: "არგენტინა",
    nameEn: "Argentina",
    capitalKa: "ბუენოს-აირესი",
    capitalEn: "Buenos Aires",
    flag: "🇦🇷",
    continentId: "southamerica",
    continentKa: "სამხრეთ ამერიკა",
    funFactKa: "არგენტინა ძალიან მხიარული ქვეყანაა, სადაც დაიბადა ცეცხლოვანი ცეკვა ტანგო და ცხოვრობენ მსოფლიოში საუკეთესო ფეხბურთელები, მაგალითად, ლეო მესი! სამხრეთით კი შეგიძლიათ შეხვდეთ ნამდვილ ველურ პინგვინებს!",
    landmarks: [
      {
        nameKa: "იგუასუს ჩანჩქერები",
        image: "https://images.unsplash.com/photo-1548625361-155deee223d5?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მსოფლიოში ერთ-ერთი უდიდესი ჩანჩქერების სისტემა, რომელიც ხმაურობს ჯუნგლებში!"
      },
      {
        nameKa: "ლა ბოკას ფერადი უბანი",
        image: "https://images.unsplash.com/photo-1610016302534-6f67f1c968d8?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ულამაზესი უბანი ბუენოს-აირესში, სადაც სახლები ცისარტყელასავითაა შეღებილი."
      }
    ],
    localFoodKa: "არგენტინული ალფახორები (ტკბილი ორცხობილები რძის კარამელით) და ასადო! 🍪🥩",
    foodImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/არგენტინა",
    quiz: [
      {
        questionKa: "რომელი ცნობილი ფეხბურთელია არგენტინელი ბავშვების უდიდესი გმირი?",
        choicesKa: ["ლეო მესი", "კრიშტიანუ რონალდუ", "ნეიმარი"],
        correctIndex: 0
      },
      {
        questionKa: "რომელი ენერგიული და ლამაზი ცეკვა დაიბადა არგენტინაში?",
        choicesKa: ["ტანგო", "ბალეტი", "ჰიპ-ჰოპი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "ცეცხლოვანი არგენტინიდან სად გავემგზავროთ?",
        choices: [
          { textKa: "ჩილეში, ანდების მთებისა და იდუმალი კუნძულის სანახავად! 🇨🇱", countryId: "chile" },
          { textKa: "ბრაზილიაში, ფეხბურთისა და ამაზონის ჯუნგლებში! 🇧🇷", countryId: "brazil" }
        ]
      }
    ]
  },
  peru: {
    id: "peru",
    nameKa: "პერუ",
    nameEn: "Peru",
    capitalKa: "ლიმა",
    capitalEn: "Lima",
    flag: "🇵🇪",
    continentId: "southamerica",
    continentKa: "სამხრეთ ამერიკა",
    funFactKa: "პერუ არის ინკების საიდუმლო იმპერიის ქვეყანა! აქ მთების მწვერვალებზე აშენებულია ქვის ძველი ქალაქები, ხოლო ბალახიან მთებში ცხოვრობენ ფუმფულა, საყვარელი ლამები და ალპაკები, რომლებსაც თბილი მატყლი აქვთ!",
    landmarks: [
      {
        nameKa: "მაჩუ-პიკჩუ",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ინკების იდუმალი ქალაქი, რომელიც ღრუბლებში, კლდოვანი მთის წვერზეა აშენებული."
      },
      {
        nameKa: "ცისარტყელას მთა",
        image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი მთა, რომლის მიწაც სხვადასხვა ფერისაა და ზუსტად ცისარტყელას ჰგავს!"
      }
    ],
    localFoodKa: "ცოცხლად დამარინადებული თევზი სევიჩე და ტკბილი სიმინდის სასმელი ჩიჩა მორადა! 🐟🌽",
    foodImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/პერუ",
    quiz: [
      {
        questionKa: "რომელი ფუმფულა და საყვარელი ცხოველი გხვდება პერუს მაღალ მთებში?",
        choicesKa: ["ლამა და ალპაკა", "ჟირაფი", "სპილო"],
        correctIndex: 0
      },
      {
        questionKa: "რა ჰქვია ინკების უძველეს ქალაქს, რომელიც ცაში, მთის წვერზეა გაშენებული?",
        choicesKa: ["მაჩუ-პიკჩუ", "კოლიზეუმი", "აკროპოლისი"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "პერუს საიდუმლოებებიდან საით გავაგრძელოთ გზა?",
        choices: [
          { textKa: "ეკვადორში - ეკვატორისა და გიგანტური კუების სანახავად! 🇪🇨", countryId: "ecuador" },
          { textKa: "არგენტინაში ფერად ლა ბოკას უბანში! 🇦🇷", countryId: "argentina" }
        ]
      }
    ]
  },
  colombia: {
    id: "colombia",
    nameKa: "კოლომბია",
    nameEn: "Colombia",
    capitalKa: "ბოგოტა",
    capitalEn: "Bogotá",
    flag: "🇨🇴",
    continentId: "southamerica",
    continentKa: "სამხრეთ ამერიკა",
    funFactKa: "კოლომბია მსოფლიოში ერთ-ერთი ყველაზე ფერადი ქვეყანაა, სადაც მოდის ძალიან არომატული ყავა, ყველგან მღერიან მხიარულ სასლას და ხარობს ათასობით საოცარი ფერის ორქიდეა ყვავილი!",
    landmarks: [
      {
        nameKa: "კოკორას ხეობა",
        image: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ხეობა, სადაც იზრდება მსოფლიოში ყველაზე მაღალი პალმის ხეები (60 მეტრამდე)!"
      },
      {
        nameKa: "ფერადი ქალაქი გუატაპე",
        image: "https://images.unsplash.com/photo-1544026852-65a49b1e32d5?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ზღაპრული პატარა ქალაქი, სადაც ყველა სახლი მოხატულია მხიარული ნახატებით."
      }
    ],
    localFoodKa: "არპა (სიმინდის თბილი ხრაშუნა ფუნთუშა ყველით) და ტკბილი ცხელი შოკოლადი! 🫓🍫",
    foodImage: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/კოლომბია",
    quiz: [
      {
        questionKa: "რით არის ცნობილი კოკორას ულამაზესი ხეობა კოლომბიაში?",
        choicesKa: ["მსოფლიოში ყველაზე მაღალი პალმებით", "ყინულის სასახლეებით", "მფრინავი რობოტებით"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "მელოდიური კოლომბიიდან საით გავფრინდეთ?",
        choices: [
          { textKa: "პერუში, იდუმალი მაჩუ-პიკჩუს სანახავად! 🇵🇪", countryId: "peru" },
          { textKa: "კოსტა-რიკაში, ზარმაცების ტყეებში! 🇨🇷", countryId: "costarica" }
        ]
      }
    ]
  },
  chile: {
    id: "chile",
    nameKa: "ჩილე",
    nameEn: "Chile",
    capitalKa: "სანტიაგო",
    capitalEn: "Santiago",
    flag: "🇨🇱",
    continentId: "southamerica",
    continentKa: "სამხრეთ ამერიკა",
    funFactKa: "ჩილე ძალიან გრძელი და წვრილი ქვეყანაა, რომელიც მთელ კონტინენტს მიჰყვება! მის შემადგენლობაშია საიდუმლოებით მოცული აღდგომის კუნძული, სადაც გიგანტური ქვის თავები დგას!",
    landmarks: [
      {
        nameKa: "აღდგომის კუნძული",
        image: "https://images.unsplash.com/photo-1510018572596-e40e2c19b412?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "უცნაური უზარმაზარი ქვის ქანდაკებები, რომლებსაც დიდი ცხვირები აქვთ."
      },
      {
        nameKa: "ატაკამას უდაბნო",
        image: "https://images.unsplash.com/photo-1447124266890-e847c13802e8?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "დედამიწაზე ყველაზე მშრალი ადგილი, სადაც ვარსკვლავები ყველაზე კაშკაშად ჩანს!"
      }
    ],
    localFoodKa: "ემპანადა (გემრიელი გამომცხვარი ღვეზელი ხორცის ან ყველის შიგთავსით)! 🥧",
    foodImage: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ჩილე",
    quiz: [
      {
        questionKa: "რა სახის გიგანტური ქანდაკებები დგას ჩილეს კუნძულზე, რომელსაც აღდგომის კუნძული ჰქვია?",
        choicesKa: ["გიგანტური ქვის ქანდაკებები (მოაი)", "ოქროს დინოზავრები", "რკინის რობოტები"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "იდუმალი ჩილედან საით გინდა წასვლა?",
        choices: [
          { textKa: "არგენტინაში, საფეხბურთო ზეიმზე! 🇦🇷", countryId: "argentina" },
          { textKa: "ბრაზილიაში, ფერად კარნავალზე! 🇧🇷", countryId: "brazil" }
        ]
      }
    ]
  },
  ecuador: {
    id: "ecuador",
    nameKa: "ეკვადორი",
    nameEn: "Ecuador",
    capitalKa: "კიტო",
    capitalEn: "Quito",
    flag: "🇪🇨",
    continentId: "southamerica",
    continentKa: "სამხრეთ ამერიკა",
    funFactKa: "ეკვადორს სახელი „ეკვატორის“ გამო ჰქვია, რადგან დედამიწის წარმოსახვითი შუა ხაზი ზუსტად ამ ქვეყანაზე გადის! აქვეა გალაპაგოსის კუნძულები, სადაც დინოზავრებისდროინდელი გიგანტური კუები ცხოვრობენ!",
    landmarks: [
      {
        nameKa: "დედამიწის შუაგული",
        image: "https://images.unsplash.com/photo-1590059128033-0c46c06a9270?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "მონუმენტი, სადაც შეგიძლიათ ცალი ფეხი ჩრდილოეთ ნახევარსფეროში დადგათ, მეორე კი სამხრეთში!"
      },
      {
        nameKa: "გალაპაგოსის კუნძულები",
        image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი კუნძულები გიგანტური კუებით, ზღვის ლომებითა და იგუანებით."
      }
    ],
    localFoodKa: "გამომცხვარი ტკბილი ბანანი ყველით (Maduro con Queso)! 🍌🧀",
    foodImage: "https://images.unsplash.com/photo-1564093490129-74f1014188b1?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ეკვადორი",
    quiz: [
      {
        questionKa: "რომელი უზარმაზარი ცხოველები ცხოვრობენ ეკვადორის გალაპაგოსის კუნძულებზე?",
        choicesKa: ["გიგანტური კუები", "პოლარული დათვები", "აფრიკული ჟირაფები"],
        correctIndex: 0
      },
      {
        questionKa: "რატომ ჰქვია ეკვადორს ეს სახელი?",
        choicesKa: ["ეკვატორის ხაზის გამო", "აქ ბევრი ყინულია", "ასე ერქვა ძველ მეფეს"],
        correctIndex: 0
      }
    ],
    dilemmas: [
      {
        questionKa: "დედამიწის შუაგულიდან სად გავემგზავროთ?",
        choices: [
          { textKa: "კოლომბიაში, ფერად ქალაქ გუატაპეში! 🇨🇴", countryId: "colombia" },
          { textKa: "პერუში - ფუმფულა ალპაკებთან! 🇵🇪", countryId: "peru" }
        ]
      }
    ]
  },

  // --- AUSTRALIA ---
  australia: {
    id: "australia",
    nameKa: "ავსტრალია",
    nameEn: "Australia",
    capitalKa: "კანბერა",
    capitalEn: "Canberra",
    flag: "🇦🇺",
    continentId: "australia",
    continentKa: "ავსტრალია",
    funFactKa: "ავსტრალიაში ცხოვრობენ მხიარული ცხოველები - კენგურუები, რომლებსაც მუცელზე აქვთ ჯიბე და თავიანთ პატარებს იქ ატარებენ! აქ ასევე ცხოვრობენ საყვარელი პატარა კოალები.",
    landmarks: [
      {
        nameKa: "სიდნეის ოპერის თეატრი",
        image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "საოცარი შენობა ოკეანის პირას, რომელიც დიდ თეთრ გემს ან ნიჟარას ჰგავს!"
      },
      {
        nameKa: "დიდი ბარიერული რიფი",
        image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=600&q=80",
        shortDescKa: "ფერადი წყალქვეშა მარჯნების სამყარო, სადაც პატარა ნემო თევზები ცხოვრობენ."
      }
    ],
    localFoodKa: "დესერტი პავლოვა (ძალიან ჰაეროვანი და ტკბილი ხილიანი ტორტი)!",
    foodImage: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&w=600&q=80",
    wikipediaUrl: "https://ka.wikipedia.org/wiki/ავსტრალია",
    quiz: [
      {
        questionKa: "რომელ ცხოველს აქვს მუცელზე სპეციალური ჯიბე პატარების სატარებლად ავსტრალიაში?",
        choicesKa: ["ლომს", "კენგურუს", "ჟირაფს"],
        correctIndex: 1
      },
      {
        questionKa: "რას ჰგავს სიდნეის ოპერის ცნობილი თეატრის სახურავი?",
        choicesKa: ["თოვლის ბაბუას", "თეთრ აფრებს / ნიჟარებს", "თვითმფრინავს"],
        correctIndex: 1
      }
    ],
    dilemmas: [
      {
        questionKa: "ავსტრალიიდან საით გაგიწევს გული, პატარა მოგზაურო?",
        choices: [
          { textKa: "საქართველოში, ჩვენს სათაყვანებელ სამშობლოში! 🇬🇪", countryId: "georgia" },
          { textKa: "იაპონიაში სუპერ მატარებლებთან! 🇯🇵", countryId: "japan" }
        ]
      }
    ]
  }
};
