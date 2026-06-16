import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Map,
  BookOpen,
  Award,
  Home,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Heart,
  Trophy,
  Compass,
  ArrowLeft,
  Check,
  Search,
  Camera,
  X,
  Loader2
} from "lucide-react";
import { CONTINENTS, COUNTRIES, Country } from "./data/countries";
import KokoCharacter, { KokoEmotion } from "./components/KokoCharacter";
import InteractiveWorldMap from "./components/InteractiveWorldMap";
import PassportJournal from "./components/PassportJournal";
import CountryQuiz from "./components/CountryQuiz";

// Relative path to the generated whimsical cover
// @ts-ignore
import coverImage from "./assets/images/kids_world_travel_cover_1781340441205.jpg";

type GameState = "WELCOME" | "MAP_MODE" | "COUNTRY_EXPLORE" | "DILEMMA";

export default function App() {
  // Game state managers
  const [gameState, setGameState] = useState<GameState>("WELCOME");
  const [activeTab, setActiveTab] = useState<"travel" | "passport">("travel");
  const [selectedContinent, setSelectedContinent] = useState<string | null>(null);
  const [activeCountry, setActiveCountry] = useState<Country | null>(null);
  const [visitedCountries, setVisitedCountries] = useState<string[]>([]);
  
  // Custom companion selection: Boy (Sani) or Girl (Ema)
  const [guideGender, setGuideGender] = useState<"boy" | "girl">(() => {
    const saved = localStorage.getItem("explorer_guide_gender");
    return (saved === "girl" ? "girl" : "boy") as "boy" | "girl";
  });
  const guideName = guideGender === "girl" ? "ემა" : "სანი";

  const handleSelectGender = (gender: "boy" | "girl") => {
    setGuideGender(gender);
    localStorage.setItem("explorer_guide_gender", gender);
    playSuccessSound();
  };
  
  // Character expression controller
  const [kokoEmotion, setKokoEmotion] = useState<KokoEmotion>("GREETING");
  const [kokoSpeech, setKokoSpeech] = useState<string>("");
  
  // Celebration animations
  const [showCelebration, setShowCelebration] = useState(false);
  const [confettiParticles, setConfettiParticles] = useState<{ id: number; x: number; y: number; color: string; scale: number }[]>([]);
  const [celebrationCountryName, setCelebrationCountryName] = useState("");

  // Helper to generate a clean Google Images search URL for children's safety and relevance
  const getGoogleImagesUrl = (query: string) => {
    const clean = query
      .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
      .replace(/[()!?,.「」“”"']/g, '')
      .trim();
    return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(clean)}`;
  };

  // Georgian to English Search Translation Mapping Dictionary for 100% reliable image retrieval
  const GEORGIAN_TO_ENGLISH_SEARCH: Record<string, string> = {
    // Georgia
    "ნარიყალას ციხესიმაგრე": "Narikala",
    "ანანურის ციხე და ჟინვალი": "Ananuri",
    "გერგეთის სამება": "Gergeti Trinity Church",
    "ხაჭაპური": "Khachapuri",
    "ხინკალი": "Khinkali",
    // France
    "ეიფელის კოშკი": "Eiffel Tower",
    "ლუვრის მუზეუმი": "Louvre",
    "ტრიუმფალური თაღი": "Arc de Triomphe",
    "კრუასანი": "Croissant",
    "ბაგეტი": "Baguette",
    "ფერადი მაკარუნები": "Macarons",
    // Italy
    "კოლიზეუმი": "Colosseum Rome",
    "პიზის კოშკი": "Leaning Tower of Pisa",
    "ვენეციის არხები": "Venice",
    "პიცა": "Italian Pizza",
    "პასტა": "Pasta",
    "ჯელატო": "Gelato",
    // Spain
    "საგრადა ფამილია": "Sagrada Familia",
    "პარკი გუელი": "Park Guell",
    "პაელია": "Paella",
    "ტკბილი ჩუროსი": "Churros",
    // United Kingdom
    "ბიგ ბენის საათი": "Big Ben",
    "ტაუერის ხიდი": "Tower Bridge",
    "ლონდონის თვალი": "London Eye",
    "თევზი და კარტოფილი ფრი": "Fish and chips",
    // Germany
    "ნოიშვანშტაინის სასახლე": "Neuschwanstein",
    "ბრანდენბურგის თაღი": "Brandenburg Gate",
    "გერმანული პრეცელები": "Pretzel",
    "ვაშლის შტრუდელი": "Apple strudel",
    // Greece
    "აკროპოლისი და პართენონი": "Acropolis",
    "სანტორინის კუნძული": "Santorini",
    "ბერძნული გემრიელი სალათი": "Greek salad",
    "გირო": "Gyros",
    // Ukraine
    "კიევის წმინდა სოფიის ტაძარი": "Saint Sophia Cathedral Kyiv",
    "სასიყვარულო მწვანე გვირაბი": "Tunnel of Love Klevan",
    "ბორში": "Borscht",
    "ვარენიკები": "Vareniki",
    // Netherlands
    "ქარის წისქვილები კინდერდეიკში": "Kinderdijk Windmills",
    "კეუკენჰოფის ტიტების ბაღი": "Keukenhof",
    "ტკბილი ვაფლები კარამელით": "Stroopwafel",
    "ჰოლანდიური ყველი": "Gouda cheese",
    // Switzerland
    "მატერჰორნის მთა": "Matterhorn",
    "ჟენევის ტბა და შილიონის ციხესიმაგრე": "Chillon Castle",
    "შოკოლადი": "Swiss chocolate",
    "ყველიანი ფონდიუ": "Cheese fondue",
    // Sweden
    "ვასას მუზეუმი": "Vasa Museum",
    "გამლა სტანი (ძველი ქალაქი)": "Gamla Stan",
    "შვედური ხორცის ბურთულები": "Swedish meatballs",
    // Portugal
    "პენას სასახლე სინტრაში": "Pena Palace",
    "ბელენის კოშკი ლისაბონში": "Belem Tower",
    "პასტელ დე ნატა": "Pastel de nata",
    // Austria
    "შენბრუნის სასახლე ვენაში": "Schonbrunn",
    "ჰალშტატის ტბისპირა სოფელი": "Hallstatt",
    "ვენური შნიცელი": "Wiener schnitzel",
    "ზახერი": "Sacher torte",
    // Ireland
    "მოჰერის გიგანტური კლდეები": "Cliffs of Moher",
    "ტრინიტის კოლეჯის ბიბლიოთეკა": "Trinity College Library",
    // Belgium
    "ატომიუმი ბრიუსელში": "Atomium Brussels",
    "გრან-პლასი": "Grand Place Brussels",
    // Poland
    "ვაველის სამეფო ციხესიმაგრე კრაკოვში": "Wawel Castle",
    "ველიჩკის მარილის შახტა": "Wieliczka Salt Mine",
    // Norway
    "ნორვეგიული ფიორდები": "Norway Fjords",
    "ლოფოტენის კუნძულების თევზსაჭერი სოფლები": "Lofoten",
    // Finland
    "სანტა კლაუსის სოფელი ლაპლანდიაში": "Santa Claus Village",
    "ათასი ტბის მხარე": "Finland lakes",
    // Czech Republic
    "კარლის ხიდი პრაღაში": "Charles Bridge",
    "პრაღის ასტრონომიული საათი": "Prague Astronomical Clock",
    // Croatia
    "პლიტვიცეს ტბების ეროვნული პარკი": "Plitvice",
    "დუბროვნიკის ძველი გალავანი": "Dubrovnik",
    // Japan
    "ფუძიამას მთა": "Mount Fuji",
    "ტოკიოს კოშკი": "Tokyo Tower",
    "კიოტოს ტაძრები": "Kyoto Temples",
    // China
    "დიდი ჩინეთის კედელი": "Great Wall of China",
    "აკრძალული ქალაქი": "Forbidden City",
    // India
    "თაჯ-მაჰალი აგრაში": "Taj Mahal",
    "ჰავა-მაჰალი (ქარების სასახლე) ჯაიპურში": "Hawa Mahal",
    // South Korea
    "კიონბოკუნის სამეფო სასახლე": "Gyeongbokgung",
    "ნამსანის კოშკი სეულში": "N Seoul Tower",
    // Thailand
    "დიდი სასახლე ბანგკოკში": "Grand Palace Bangkok",
    "მცურავი ბაზრები": "Floating Market Thailand",
    // Turkey
    "აია-სოფიას ტაძარი სტამბოლში": "Hagia Sophia",
    "კაპადოკიის საჰაერო ბუშტების ხეობა": "Cappadocia balloons",
    // Indonesia
    "ბორობუდურის გიგანტური ტაძარი": "Borobudur",
    "ბალის ულამაზესი ბრინჯის ტერასები": "Bali Rice Terraces",
    // Vietnam
    "ჰალონგის უბე": "Ha Long Bay",
    "ოქროს ხიდი დანანგში": "Golden Bridge Vietnam",
    // Saudi Arabia
    "ჰეგრა (მადაინ-სალიჰი)": "Mada'in Salih",
    "კინგდომ ცენტრი რიადში": "Kingdom Centre Riyadh",
    // UAE
    "ბურჯ ხალიფა დუბაიში": "Burj Khalifa",
    "პალმა ჯუმეირას კუნძული": "Palm Jumeirah",
    // Singapore
    "ყურის ბაღები (Gardens by the Bay)": "Gardens by the Bay",
    "ჯოულის აეროპორტის ტყე-ჩანჩქერი": "Jewel Changi",
    // Israel
    "იერუსალიმის ძველი ქალაქი": "Old City Jerusalem",
    "მკვდარი ზღვა": "Dead Sea",
    // Mongolia
    "ჩინგიზ-ყაენის გიგანტური ძეგლი": "Genghis Khan Statue",
    "გობის უდაბნო": "Gobi Desert",
    // Kazakhstan
    "ბაიტერეკის კოშკი ასტანაში": "Bayterek Tower",
    "ჩარინის წითელი კანიონი": "Charyn Canyon",
    // Maldives
    "წყალზე აშენებული კოტეჯები": "Maldives water villas",
    "თეთრი ქვიშის პლაჟები": "Maldives beaches",
    // Philippines
    "შოკოლადის ბორცვები ბოჰოლში": "Chocolate Hills",
    "ელ-ნიდოს ლაგუნები": "El Nido",
    // Sri Lanka
    "სიგირიას ლომის კლდე": "Sigiriya",
    "ცხრათაღიანი ხიდი ელაში": "Nine Arch Bridge",
    // Egypt
    "გიზის დიდი პირამიდები": "Giza Pyramids",
    "დიდი სფინქსი": "Great Sphinx",
    // Kenya
    "მასაი-მარას ეროვნული პარკი": "Masai Mara",
    "ნაირობის ჟირაფების ცენტრი": "Giraffe Centre Nairobi",
    // USA
    "თავისუფლების ქანდაკება": "Statue of Liberty",
    "ოქროს კარიბჭის ხიდი": "Golden Gate Bridge",
    "დიდი კანიონი": "Grand Canyon",
    // Canada
    "ნიაგარის ჩანჩქერი": "Niagara Falls",
    "ლურჯი ლუიზას ტბა": "Lake Louise",
    // Mexico
    "ჩიჩენ-იცა": "Chichen Itza",
    "კაბო-სან-ლუკასი": "Cabo San Lucas",
    // Cuba
    "ძველი ჰავანას ქუჩები": "Old Havana",
    "ვარადეროს სანაპირო": "Varadero beach",
    // Costa Rica
    "მანუელ ანტონიოს პარკი": "Manuel Antonio",
    "არენალის ვულკანი": "Arenal Volcano",
    // Brazil
    "ქრისტეს დიდი ქანდაკება": "Christ the Redeemer",
    "ამაზონის ჯუნგლები": "Amazon Rainforest",
    // Argentina
    "იგუასუს ჩანჩქერები": "Iguazu Falls",
    "ლა ბოკას ფერადი უბანი": "La Boca",
    // Peru
    "მაჩუ-პიკჩუ": "Machu Picchu",
    "ცისარტყელას მთა": "Rainbow Mountain",
    // Colombia
    "კოკორას ხეობა": "Cocora Valley",
    "ფერადი ქალაქი გუატაპე": "Guatape",
    // Chile
    "აღდგომის კუნძული": "Easter Island",
    "ატაკამას უდაბნო": "Atacama Desert",
    // Ecuador
    "დედამიწის შუაგული": "Mitad del Mundo",
    "გალაპაგოსის კუნძულები": "Galapagos Islands",
    // Australia
    "სიდნეის ოპერის თეატრი": "Sydney Opera House",
    "დიდი ბარიერული რიფი": "Great Barrier Reef"
  };

  const getEnglishSearchQuery = (text: string): string => {
    const cleanInput = text.trim();
    if (GEORGIAN_TO_ENGLISH_SEARCH[cleanInput]) {
      return GEORGIAN_TO_ENGLISH_SEARCH[cleanInput];
    }
    // Deep partial substring search
    const cleanLower = cleanInput.toLowerCase();
    for (const [key, val] of Object.entries(GEORGIAN_TO_ENGLISH_SEARCH)) {
      if (cleanLower.includes(key.toLowerCase()) || key.toLowerCase().includes(cleanLower)) {
        return val;
      }
    }
    return cleanInput;
  };

  // Kids-Friendly Google Image Search Navigator
  const openGoogleImages = (query: string) => {
    // Clean emojis, parentheses, and helper characters
    const cleanWord = query
      .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
      .replace(/[()!?,.「」“”"']/g, '')
      .replace(/სამზარეულო:|დედაქალაქი:/gi, '')
      .trim();

    const translatedQuery = getEnglishSearchQuery(cleanWord);
    
    // safe=active turns on SafeSearch explicitly for child safety!
    const googleImagesUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(translatedQuery)}&safe=active`;
    
    // Redirect the browser window to open in a new tab safely (bypassing any iframe framing restrictions!)
    window.open(googleImagesUrl, "_blank");
  };

  // Synthesize beautiful victory sound effects using browser Web Audio API
  const playSuccessSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      
      const playNote = (pitch: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(pitch, start);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.start(start);
        osc.stop(start + duration);
      };

      // Beautiful ascending arpeggio chime!
      playNote(523.25, now, 0.35);        // C5
      playNote(659.25, now + 0.08, 0.35);  // E5
      playNote(783.99, now + 0.16, 0.35);  // G5
      playNote(1046.50, now + 0.28, 0.5);  // C6
    } catch (e) {
      console.warn("AudioContext blocked or failed", e);
    }
  };

  // Load visited progress from localStorage on start
  useEffect(() => {
    const saved = localStorage.getItem("world_explorer_visited");
    if (saved) {
      try {
        setVisitedCountries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse visited countries", e);
      }
    }
  }, []);

  // Save progress to localStorage anytime stamps change
  const markCountryAsVisited = (countryId: string) => {
    if (!visitedCountries.includes(countryId)) {
      const updated = [...visitedCountries, countryId];
      setVisitedCountries(updated);
      localStorage.setItem("world_explorer_visited", JSON.stringify(updated));
      
      // Play beautiful audio victory sounds requested by the user
      playSuccessSound();

      // Trigger confetti celebration!
      setCelebrationCountryName(COUNTRIES[countryId]?.nameKa || "");
      setShowCelebration(true);
      triggerConfetti();
      setKokoEmotion("EXCITED");
      
      // Auto close celebration after a few seconds
      setTimeout(() => {
        setShowCelebration(false);
      }, 4500);
    }
  };

  const triggerConfetti = () => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100, // percentage x
      y: Math.random() * 50 + 10,  // percentage y
      color: ["#FBBF24", "#F87171", "#60A5FA", "#34D399", "#F472B6", "#A78BFA"][Math.floor(Math.random() * 6)],
      scale: Math.random() * 1.5 + 0.6,
    }));
    setConfettiParticles(newParticles);
  };

  // Helper to trigger text updates (without TTS)
  const updateSpeechAndEmotion = (speech: string, emotion: KokoEmotion) => {
    setKokoSpeech(speech);
    setKokoEmotion(emotion);
  };

  // Setup initial speech on welcome or state transition
  useEffect(() => {
    if (gameState === "WELCOME") {
      updateSpeechAndEmotion(
        `გამარჯობა! მე ${guideName} მქვია, შენი მეგობარი მეგზური! 🦊🎒 ძალიან მიყვარს ახალი ადგილების აღმოჩენა. მზად ხარ ერთად ვიმოგზაუროთ მთელ დედამიწაზე?`,
        "GREETING"
      );
    } else if (gameState === "MAP_MODE") {
      if (!selectedContinent) {
        updateSpeechAndEmotion(
          "შეხედე მსოფლიო რუკას! რა ლამაზია! 😍 აირჩიე რომელიმე ფერადი კონტინენტი და ერთად შევისწავლოთ იგი! სად გაგიწევს გული?",
          "THINKING"
        );
      } else {
        const cont = CONTINENTS[selectedContinent];
        updateSpeechAndEmotion(
          `ვააა, ${cont.nameKa}! ${cont.descriptionKa} ${cont.emoji} რომელი ქვეყნით დავიწყოთ მოგზაურობა? აირჩიე ქვეყანა! 👇`,
          "GREETING"
        );
      }
    }
  }, [gameState, selectedContinent, guideGender, guideName]);

  const handleStartGame = () => {
    setGameState("MAP_MODE");
    setSelectedContinent(null);
    setActiveCountry(null);
  };

  // When a continent card or map slice is selected
  const handleSelectContinent = (id: string) => {
    setSelectedContinent(id);
    setGameState("MAP_MODE");
    setActiveCountry(null);
  };

  // When a country is chosen within a continent
  const handleSelectCountry = (countryId: string) => {
    const country = COUNTRIES[countryId];
    if (country) {
      setActiveCountry(country);
      setGameState("COUNTRY_EXPLORE");
      markCountryAsVisited(countryId);

      updateSpeechAndEmotion(
        `ჩავედით! ✈️ ეს არის ${country.nameKa}! მისი დედაქალაქია ${country.capitalKa} ${country.flag}. შეხედე, რა საოცარი ადგილები და კერძებია აქ!`,
        "EXCITED"
      );
    }
  };

  // When clicking "Direct Stamp Travel" inside the Passport index
  const handleSelectCountryDirect = (countryId: string) => {
    setActiveTab("travel");
    handleSelectCountry(countryId);
  };

  // Launching the interactive question (Dilemma) to travel to another country
  const handleStartDilemma = () => {
    if (activeCountry) {
      setGameState("DILEMMA");
      const randomDilemma = activeCountry.dilemmas[Math.floor(Math.random() * activeCountry.dilemmas.length)];
      updateSpeechAndEmotion(
        randomDilemma?.questionKa || "მოდი, ახალ საოცრებაზე გადავიდეთ! მიპასუხე ამ კითხვაზე:",
        "THINKING"
      );
    }
  };

  // Selecting the choice inside the dilemma question
  const handleSolveDilemma = (targetCountryId: string) => {
    const targetCountry = COUNTRIES[targetCountryId];
    if (targetCountry) {
      updateSpeechAndEmotion(
        `ვაა! სუპერ არჩევანია! 🤩 გავფრინდით ${targetCountry.nameKa}-ში! კრუიზები, ფრენები...`,
        "EXCITED"
      );
      
      // Delay transition to country view slightly to show Koko celebrating!
      setTimeout(() => {
        handleSelectCountry(targetCountryId);
      }, 1500);
    }
  };

  const handleResetProgress = () => {
    if (window.confirm("ნამდვილად გსურს მოგზაურობის ყველა ბეჭდის წაშლა? ყოველივე თავიდან დაიწყება! 😮")) {
      setVisitedCountries([]);
      localStorage.removeItem("world_explorer_visited");
      setGameState("WELCOME");
      setSelectedContinent(null);
      setActiveCountry(null);
      updateSpeechAndEmotion("ყველაფერი სუფთაა! მზად ვართ ახალი მოგზაურობისთვის!", "GREETING");
    }
  };

  const getFilteredCountries = () => {
    if (!selectedContinent) return [];
    return Object.values(COUNTRIES).filter(c => c.continentId === selectedContinent);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans relative pb-8">
      {/* Decorative cartoon top floating clouds */}
      <div className="absolute top-10 left-10 w-24 h-12 bg-white/50 rounded-full blur-xs pointer-events-none animate-bob" />
      <div className="absolute top-24 right-16 w-32 h-14 bg-white/70 rounded-full blur-xs pointer-events-none animate-bob" style={{ animationDelay: "1.5s" }} />

      {/* Main Container Header */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-2xs sticky top-0 z-40 transition-shadow">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setGameState("WELCOME")}
            className="flex items-center gap-2 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 bg-amber-100 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-amber-200 group-hover:scale-110 transition-transform">
              🌎
            </div>
            <div>
              <h1 className="font-display font-extrabold text-[#78350F] text-base md:text-lg tracking-tight inline-flex items-center gap-1">
                მსოფლიო მოგზაური
              </h1>
              <p className="text-[10px] text-amber-600 font-bold block">საბავშვო თამაში</p>
            </div>
          </button>

          {/* Quick Stats Toolbar */}
          <div className="flex items-center gap-3">


            {/* Travel vs Passport top Tab view toggle */}
            {gameState !== "WELCOME" && (
              <div className="bg-[#FAF9F5] border border-orange-100 p-1 rounded-xl flex shadow-inner">
                <button
                  id="tab-travel"
                  onClick={() => {
                    setActiveTab("travel");
                    if (gameState === "WELCOME") setGameState("MAP_MODE");
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    activeTab === "travel"
                      ? "bg-amber-500 text-white shadow-sm"
                      : "text-slate-600 hover:bg-amber-50"
                  }`}
                >
                  <Map className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">რუკა</span>
                </button>
                <button
                  id="tab-passport"
                  onClick={() => setActiveTab("passport")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    activeTab === "passport"
                      ? "bg-amber-500 text-white shadow-sm"
                      : "text-slate-600 hover:bg-amber-50"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">პასპორტი ({visitedCountries.length})</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 mt-5 md:mt-8">
        
        {/* Confetti Explosion Visual Celebration overlay */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-amber-500/10 backdrop-blur-xs"
            >
              {/* Confetti pieces pouring */}
              {confettiParticles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-lg"
                  style={{
                    backgroundColor: p.color,
                    width: 14 * p.scale,
                    height: 8 * p.scale,
                    left: `${p.x}%`,
                    top: `-10px`,
                    transform: "rotate(45deg)",
                  }}
                  animate={{
                    y: ["0vh", "110vh"],
                    x: [`${p.x}%`, `${p.x + (Math.random() * 20 - 10)}%`],
                    rotate: [0, 360 * p.scale],
                  }}
                  transition={{
                    duration: 2.8 + Math.random() * 2,
                    ease: "easeOut",
                  }}
                />
              ))}

              {/* Big central congratulation sticker */}
              <motion.div
                initial={{ scale: 0.3, y: 100, rotate: -15 }}
                animate={{ scale: 1, y: 0, rotate: 0 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 10 }}
                className="bg-white border-4 border-amber-400 p-6 md:p-8 rounded-[40px] text-center shadow-xl max-w-xs mx-4"
              >
                <div className="text-6xl mb-3">🏅🏛️</div>
                <h3 className="text-xl font-display font-extrabold text-[#78350F] mb-1">
                  ახალი ბეჭედი!
                </h3>
                <p className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-3">
                  {celebrationCountryName}
                </p>
                <p className="text-xs text-stone-500">
                  ვაშა! შენს პასპორტს ახალი ულამაზესი ბეჭედი დაემატა. {guideName} ძალიან ამაყობს შენით! 🎉
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic speech bubble + Koko Character Section (Sticks to the top of pages) */}
        {gameState !== "WELCOME" && activeTab === "travel" && (
          <div className="w-full bg-[#FCFBF7] border border-orange-100 rounded-3xl p-4 mb-6 shadow-sm flex flex-col sm:flex-row items-center gap-4 relative overflow-hidden">
            {/* Soft background pattern */}
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-orange-400/5 to-transparent pointer-events-none" />
            
            <div className="shrink-0">
              <KokoCharacter emotion={kokoEmotion} size={110} gender={guideGender} />
            </div>

            {/* Bubble content */}
            <div className="flex-grow flex flex-col justify-center">
              <div className="relative bg-white border border-orange-100 rounded-2xl p-4 shadow-3xs">
                {/* Visual arrow pointer towards Koko on desktop or top on mobile */}
                <div className="absolute left-4 -top-2 sm:top-1/2 sm:-left-2 w-3.5 h-3.5 bg-white border-l border-t sm:border-t-0 sm:border-r-0 sm:border-b sm:border-l border-orange-100 rotate-45 sm:-translate-y-1/2" />
                
                <p className="text-sm md:text-base font-medium text-slate-700 leading-relaxed font-sans select-none">
                  {kokoSpeech}
                </p>
              </div>

              {/* Character Speaker Name Tag */}
              <span className="text-3xs uppercase tracking-wider font-extrabold text-amber-600 mt-2 pl-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" /> {guideName} მეგზური გირჩევს
              </span>
            </div>
          </div>
        )}

        {/* Tab-driven layout: Travel vs Passport */}
        {activeTab === "passport" && gameState !== "WELCOME" ? (
          <div className="animate-fade-in">
            <PassportJournal
              visitedCountries={visitedCountries}
              onSelectCountryDirect={handleSelectCountryDirect}
            />

            {/* Danger Zone: reset data for replayability */}
            {visitedCountries.length > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  id="reset-progress-btn"
                  onClick={handleResetProgress}
                  className="px-4 py-2 border-2 border-dashed border-red-200 text-red-500 hover:text-red-600 hover:bg-red-50 text-xs font-bold rounded-2xl transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  პასპორტის ბეჭდების სრულად წაშლა (თავიდან დაწყება)
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Normal Adventure State Routing */
          <AnimatePresence mode="wait">
            
            {/* 1. WELCOME STEP */}
            {gameState === "WELCOME" && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white border border-orange-100 rounded-3xl p-6 md:p-10 shadow-sm overflow-hidden"
              >
                {/* Left side character + splash graphic elements */}
                <div className="flex flex-col items-center text-center p-2 order-2 md:order-1">
                  <KokoCharacter emotion={kokoEmotion} size={180} gender={guideGender} />
                  
                  <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mt-6 relative max-w-sm">
                    <p className="text-slate-750 text-sm md:text-base font-medium leading-relaxed italic">
                      &ldquo;{kokoSpeech}&rdquo;
                    </p>
                    <div className="absolute top-[-8px] left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-50 rotate-45 border-l border-t border-amber-100" />
                  </div>
                </div>

                {/* Right side colorful artwork cover and big enter trigger */}
                <div className="flex flex-col justify-center order-1 md:order-2 h-full">
                  <div className="relative rounded-2xl overflow-hidden border-4 border-amber-400 shadow-md aspect-[4/3] mb-6">
                    <img
                      src={coverImage}
                      alt="მსოფლიო მოგზაური"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full border border-orange-100 text-2xs font-extrabold text-[#78350F] flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300 animate-spin-slow" />
                      გეოგრაფიული თამაში ბავშვებისთვის
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-display font-black text-slate-800 tracking-tight leading-tight">
                    მოდი დავიწყოთ საოცარი <span className="text-amber-500">გზა-მოგზაურობა!</span> 🎒🗺️
                  </h2>
                  <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                    ეს არის მთლიანად საბავშვო საგანმანათლებლო თამაში, რომელიც დაგეხმარება შეისწავლო კონტინენტები, გახსნა სხვადასხვა ქვეყნის დროშები, გაიგო საინტერესო ფაქტები და შეაგროვო მოგზაურის პირადი პასპორტის ბეჭდები!
                  </p>

                  {/* Gender / Companion Selector */}
                  <div className="mt-5 space-y-3 bg-amber-50/50 p-4 rounded-2xl border border-amber-100/50">
                    <p className="text-xs font-black uppercase tracking-wider text-[#78350F] select-none flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300 animate-spin-slow" /> აირჩიე შენი მეგზური:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {/* Boy Choice (Sani) */}
                      <button
                        type="button"
                        onClick={() => handleSelectGender("boy")}
                        className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
                          guideGender === "boy"
                            ? "bg-white border-amber-400 shadow-sm ring-2 ring-amber-400/20"
                            : "bg-white/80 border-gray-150 hover:border-gray-300"
                        }`}
                      >
                        <div className="relative">
                          <KokoCharacter emotion="GREETING" size={64} gender="boy" />
                          {guideGender === "boy" && (
                            <div className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full p-0.5 shadow-sm">
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </div>
                          )}
                        </div>
                        <span className="text-xs font-display font-black text-[#78350F] mt-1.5">
                          სანი (ბიჭი) 👦
                        </span>
                      </button>

                      {/* Girl Choice (Ema) */}
                      <button
                        type="button"
                        onClick={() => handleSelectGender("girl")}
                        className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
                          guideGender === "girl"
                            ? "bg-white border-pink-400 shadow-sm ring-2 ring-pink-400/20"
                            : "bg-white/80 border-gray-150 hover:border-gray-300"
                        }`}
                      >
                        <div className="relative">
                          <KokoCharacter emotion="GREETING" size={64} gender="girl" />
                          {guideGender === "girl" && (
                            <div className="absolute -top-1 -right-1 bg-pink-500 text-white rounded-full p-0.5 shadow-sm">
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </div>
                          )}
                        </div>
                        <span className="text-xs font-display font-black text-pink-700 mt-1.5">
                          ემა (გოგო) 👧
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    id="btn-play-now"
                    onClick={handleStartGame}
                    className="mt-6 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-display font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-amber-500/20 hover:shadow-xl transition-all hover:scale-[1.03] active:scale-[0.98] w-full flex items-center justify-center gap-2 text-center border-b-4 border-amber-700"
                  >
                    დაიწყე თამაში! 🚀
                  </button>
                </div>
              </motion.div>
            )}

            {/* 2. MAP & CONTINENT DISCOVERY */}
            {gameState === "MAP_MODE" && (
              <motion.div
                key="map_mode"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* World Map Container */}
                <InteractiveWorldMap
                  onSelectContinent={handleSelectContinent}
                  selectedContinentId={selectedContinent}
                />

                {/* Selected Continent countries list */}
                {selectedContinent && (
                  <motion.div
                    id="continent-countries-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-orange-100 rounded-3xl p-5 md:p-6 shadow-xs"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-sans font-bold text-slate-850 flex items-center gap-2">
                        {CONTINENTS[selectedContinent]?.emoji} ამ კონტინენტის ქვეყნები:
                      </h4>
                      <button
                        onClick={() => setSelectedContinent(null)}
                        className="text-2xs font-bold text-amber-600 hover:text-amber-700 underline"
                      >
                        რუკაზე დაბრუნება
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {getFilteredCountries().map((country) => (
                        <button
                          id={`btn-country-select-${country.id}`}
                          key={country.id}
                          onClick={() => handleSelectCountry(country.id)}
                          className="bg-amber-50/50 border border-orange-100 hover:bg-amber-50 hover:border-amber-300 rounded-2xl p-4 flex items-center gap-3 transition-all text-left shadow-2xs group focus:outline-none focus:ring-2 focus:ring-amber-400"
                        >
                          <span className="text-3xl filter drop-shadow-sm group-hover:scale-115 transition-transform">
                            {country.flag}
                          </span>
                          <div className="min-w-0">
                            <h5 className="font-bold text-sm text-slate-800 group-hover:text-amber-800 transition-colors line-clamp-1">
                              {country.nameKa}
                            </h5>
                            <p className="text-[10px] text-stone-500 font-sans mt-0.5">
                              დედაქალაქი: {country.capitalKa}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* 3. ACTIVE COUNTRY EXPLORATION CARD */}
            {gameState === "COUNTRY_EXPLORE" && activeCountry && (
              <motion.div
                key="country_explore"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white border border-stone-200/80 rounded-[32px] overflow-hidden shadow-sm"
              >
                {/* Visual Header of the country card */}
                <div className="bg-gradient-to-r from-amber-400/10 via-amber-50 to-orange-400/5 px-6 py-5 border-b border-orange-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="flex items-center gap-3.5">
                    {/* Country flag indicator */}
                    <div className="w-14 h-14 bg-white shadow-md border border-stone-100 rounded-2xl flex items-center justify-center text-4xl transform -rotate-3 hover:rotate-3 transition-transform">
                      {activeCountry.flag}
                    </div>
                    <div>
                      {/* Active country name */}
                      <div className="flex items-center gap-2">
                        <span className="text-stone-400 text-2xs font-extrabold uppercase tracking-widest block">
                          {activeCountry.continentKa}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-xl md:text-2xl text-slate-850 mt-0.5">
                        {activeCountry.nameKa}
                      </h3>
                    </div>
                  </div>

                  {/* Back to map link */}
                  <button
                    onClick={() => {
                      setGameState("MAP_MODE");
                      setSelectedContinent(activeCountry.continentId);
                    }}
                    className="px-3.5 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-50 active:bg-stone-100 text-xs font-bold text-slate-600 flex items-center gap-1.5 shadow-2xs transition-all animate-none"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    უკან დაბრუნება
                  </button>
                </div>

                {/* Main Body Grid */}
                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Column: Facts, Fun facts, and Wikipedia */}
                  <div className="space-y-6">
                    {/* Basic Info Box */}
                    <div className="bg-amber-50/25 border border-orange-100 rounded-2xl p-5 space-y-4 shadow-3xs text-left">
                      <div>
                        <span className="text-stone-400 text-3xs font-extrabold uppercase tracking-widest block">🏛️ დედაქალაქი</span>
                        <h4 className="text-slate-800 text-base font-black mt-1">
                          {activeCountry.capitalKa}
                        </h4>
                      </div>

                      {activeCountry.funFactKa && (
                        <div className="border-t border-orange-100/55 pt-4">
                          <span className="text-amber-800 text-3xs font-black uppercase tracking-wider block">💡 საინტერესო ფაქტი ქვეყანაზე:</span>
                          <p className="text-[#78350F] text-xs font-medium leading-relaxed mt-1 font-sans">
                            {activeCountry.funFactKa}
                          </p>
                        </div>
                      )}

                      {activeCountry.wikipediaUrl && (
                        <div className="border-t border-orange-100/55 pt-4">
                          <a
                            href={activeCountry.wikipediaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-amber-600 hover:text-amber-700 font-bold underline"
                          >
                            სრულად წაიკითხე ვიკიპედიაზე ↗
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Fun Interactive Card */}
                    <div className="bg-orange-50/20 border border-orange-100/40 rounded-3xl p-6 text-center space-y-3 relative overflow-hidden">
                      <div className="absolute -left-4 -top-4 w-16 h-16 bg-orange-100/25 rounded-full pointer-events-none" />
                      <div className="text-3xl">🎒🎒</div>
                      <h4 className="text-xs font-extrabold text-[#78350F] uppercase tracking-wider">მზად ხარ ახალი თავგადასავლებისთვის?</h4>
                      <p className="text-[11px] text-stone-500 leading-normal max-w-sm mx-auto font-sans">
                        გადახედე მარჯვნივ მოცემულ დიდებულ ღირსშესანიშნაობებსა და ადგილობრივ კერძებს. თითოეულზე შეგიძლია აქვე გახსნა რეალური ფოტოები Google-ში!
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Visual highlights (Photos of Landmarks & Food) */}
                  <div className="space-y-4 text-left">
                    <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#78350F] ml-1">
                      ქვეყნის საოცრებები 📸🌟
                    </h4>

                    {/* General sights gallery explorer button */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50/35 border-2 border-amber-300 rounded-3xl p-4.5 shadow-2xs flex flex-col justify-center items-center text-center gap-2.5 hover:border-amber-400 hover:shadow-xs transition-all relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-20 h-20 bg-amber-200/10 rounded-full -mr-6 -mt-6 pointer-events-none group-hover:scale-110 transition-transform"></div>
                      
                      <div className="w-11 h-11 bg-white border border-amber-200 rounded-2xl flex items-center justify-center text-2xl shadow-4xs transition-transform group-hover:scale-110 group-hover:rotate-3 select-none">
                        🗺️
                      </div>
                      
                      <div>
                        <h5 className="text-xs font-black text-amber-900 leading-tight">
                          {activeCountry.nameKa}-ის საუკეთესო ხედები
                        </h5>
                        <p className="text-[10px] text-amber-700/80 mt-1 max-w-[240px] leading-tight font-sans">
                          აღმოაჩინე ქვეყნის ულამაზესი ხედები, მთები, კულტურა და ბუნება!
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          openGoogleImages(`${activeCountry.nameKa} landmarks scenery`);
                        }}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white rounded-xl text-[11px] font-black shadow-3xs transition-all active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Search className="w-3.5 h-3.5 stroke-[2.5]" /> ნახე ფოტოები Google-ში 📸
                      </button>
                    </div>

                    {/* Landmarks mapped properly */}
                    {activeCountry.landmarks && activeCountry.landmarks.map((landmark, idx) => {
                      return (
                        <div key={idx} className="bg-[#FAF9F5] border border-orange-100 rounded-2xl overflow-hidden shadow-2xs hover:border-amber-300 hover:shadow-xs transition-all flex flex-col">
                          <button
                            onClick={() => openGoogleImages(`${landmark.nameKa} ${activeCountry.nameEn}`)}
                            className="h-28 bg-gradient-to-br from-amber-50 to-orange-50/40 flex flex-col justify-center items-center gap-1.5 p-4 text-center cursor-pointer transition-all hover:from-amber-100/60 hover:to-orange-100/30 group border-b border-orange-100/50 active:scale-[0.99] w-full"
                          >
                            <div className="w-10 h-10 bg-amber-100/80 rounded-full flex items-center justify-center text-amber-600 transition-all group-hover:scale-110 group-hover:rotate-6 shadow-3xs">
                              <Camera className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100/50 px-2.5 py-0.5 rounded-full group-hover:bg-amber-500 group-hover:text-white transition-all shadow-4xs flex items-center gap-1">
                              <Search className="w-2.5 h-2.5" /> ნახე ფოტოები Google-ში 📸
                            </span>
                          </button>
                          <div className="p-3.5 flex-1 flex flex-col text-left">
                            <p className="text-xs font-bold text-slate-800">
                              📍 {landmark.nameKa}
                            </p>
                            <p className="text-[11px] text-stone-500 mt-1 font-sans leading-relaxed flex-1">
                              {landmark.shortDescKa}
                            </p>
                          </div>
                        </div>
                      );
                    })}

                    {/* Travel Food view module mapped inline */}
                    {activeCountry.localFoodKa && (() => {
                      const cleanFoodName = activeCountry.localFoodKa.split('(')[0].trim().replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '');
                      return (
                        <div className="bg-[#FAF9F5] border border-orange-100 rounded-2xl overflow-hidden shadow-2xs hover:border-emerald-300 hover:shadow-xs transition-all flex flex-col">
                          <button
                            onClick={() => openGoogleImages(`${cleanFoodName} ${activeCountry.nameEn}`)}
                            className="h-28 bg-gradient-to-br from-emerald-50 via-teal-50/10 to-transparent flex flex-col justify-center items-center gap-1.5 p-4 text-center cursor-pointer transition-all hover:from-emerald-100/50 hover:to-teal-50/20 group border-b border-orange-100/50 active:scale-[0.99] w-full"
                          >
                            <div className="w-10 h-10 bg-emerald-100/80 rounded-full flex items-center justify-center text-emerald-600 transition-all group-hover:scale-110 group-hover:rotate-6 shadow-3xs">
                              <span className="text-xl">🍽️</span>
                            </div>
                            <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100/50 px-2.5 py-0.5 rounded-full group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-4xs flex items-center gap-1">
                              <Search className="w-2.5 h-2.5" /> ნახე კერძი Google-ში 🍲
                            </span>
                          </button>
                          <div className="p-3.5 flex-1 text-left">
                            <span className="text-[9px] uppercase font-black text-emerald-600 bg-[#E6F4EA] border border-emerald-100 rounded px-1.5 py-0.5 font-sans">სამზარეულო</span>
                            <p className="text-xs font-bold text-slate-800 mt-2">
                              🍽️ {activeCountry.localFoodKa}
                            </p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Country Quiz section for kids to check memory */}
                <div className="p-6 border-t border-orange-100 bg-amber-50/15">
                  <CountryQuiz
                    quizQuestions={activeCountry.quiz}
                    countryName={activeCountry.nameKa}
                    onSuccessSound={playSuccessSound}
                    onQuizComplete={() => {
                      setKokoEmotion("EXCITED");
                    }}
                  />
                </div>

                {/* Play to Next crossroads footer trigger */}
                <div className="bg-[#FAF9F5] px-6 py-5 border-t border-orange-100 flex flex-col sm:flex-row justify-between items-center gap-3">
                  <div className="text-center sm:text-left">
                    <p className="text-2xs text-stone-500 uppercase font-black tracking-wider">რა გავაკეთოთ შემდეგ?</p>
                    <p className="text-xs text-[#78350F] font-bold mt-0.5">
                      დააწკაპუნე და {guideName} შემოგთავაზებს ახალ სახალისო მიმართულებებს!
                    </p>
                  </div>

                  <button
                    id="btn-next-dilemma"
                    onClick={handleStartDilemma}
                    className="bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-display font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1 shrink-0 border-b-2 border-amber-700"
                  >
                    ვაგრძელებთ მოგზაურობას!
                    <ChevronRight className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* 4. DILEMMA CHOICE SCREEN (Interactive crossroads question) */}
            {gameState === "DILEMMA" && activeCountry && (
              <motion.div
                key="dilemma"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-gradient-to-b from-amber-50/50 to-white border-2 border-amber-300 rounded-[32px] p-6 md:p-8 shadow-md relative"
              >
                {/* Floating graphic element */}
                <div className="absolute top-4 right-4 text-amber-300 animate-bob">
                  <Sparkles className="w-8 h-8 opacity-40 fill-amber-200" />
                </div>

                <div className="flex flex-col items-center text-center max-w-xl mx-auto space-y-6">
                  {/* Cartoon Character representation thinking about foods or monuments */}
                  <KokoCharacter emotion="THINKING" size={120} gender={guideGender} />

                  <div className="space-y-2">
                    <span className="text-3xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-extrabold uppercase tracking-wide">
                      გზაჯვარედინის კითხვა 🤔🗺️
                    </span>
                    <h3 className="text-lg md:text-xl font-display font-extrabold text-[#78350F] leading-snug mt-2 select-none px-4">
                      {activeCountry.dilemmas[0]?.questionKa}
                    </h3>
                  </div>

                  {/* Render the clickable dilemma options requested by user */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-2">
                    {activeCountry.dilemmas[0]?.choices.map((choice, index) => {
                      const targetCo = COUNTRIES[choice.countryId];
                      return (
                        <button
                          id={`dilemma-choice-${index}`}
                          key={choice.countryId}
                          onClick={() => handleSolveDilemma(choice.countryId)}
                          className="bg-white hover:bg-amber-50 border-2 border-stone-200 hover:border-amber-400 rounded-2xl p-5 text-left transition-all active:scale-[0.98] shadow-2xs hover:shadow-sm focus:outline-none flex flex-col justify-between h-40 group"
                        >
                          {/* Inner preview card graphics */}
                          <div className="flex justify-between items-start w-full">
                            <span className="text-3xs uppercase tracking-wider font-extrabold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                              მიმართულება {index + 1}
                            </span>
                            <span className="text-3xl filter drop-shadow-sm group-hover:scale-115 transition-all">
                              {targetCo?.flag}
                            </span>
                          </div>

                          <div className="mt-4">
                            <p className="text-sm font-extrabold text-slate-800 tracking-tight group-hover:text-amber-800 transition-colors line-clamp-2 leading-relaxed">
                              {choice.textKa}
                            </p>
                            <span className="text-2xs font-bold text-slate-400 mt-1 block font-sans">
                              ქვეყანა: {targetCo?.nameKa}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick cancel button to go back to exploring */}
                  <button
                    onClick={() => setGameState("COUNTRY_EXPLORE")}
                    className="text-xs font-bold text-slate-400 hover:text-slate-500 pt-2 underline"
                  >
                    ჯერ ამ ქვეყნის საოცრებებში დავრჩეთ
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        )}
      </main>

      {/* Main Footer Copyright and helper details */}
      <footer className="w-full max-w-4xl mx-auto px-4 mt-12 pt-6 border-t border-orange-100 text-center relative z-10">
        <p className="text-stone-400 text-3xs tracking-wider">
          © {new Date().getFullYear()} მსოფლიო მოგზაური • შექმნილია პატარა მკვლევარებისთვის • PWA Pinned App
        </p>
      </footer>
    </div>
  );
}
