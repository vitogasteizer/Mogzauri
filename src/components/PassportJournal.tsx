import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { COUNTRIES, Country } from "../data/countries";
import { Award, BookOpen, Check, ShieldCheck, Star } from "lucide-react";

interface PassportJournalProps {
  visitedCountries: string[];
  onSelectCountryDirect: (countryId: string) => void;
}

export default function PassportJournal({
  visitedCountries,
  onSelectCountryDirect,
}: PassportJournalProps) {
  const totalCountries = Object.keys(COUNTRIES).length;
  const visitPercentage = Math.round((visitedCountries.length / totalCountries) * 100);

  // Define explorer badge levels
  const getExplorerTitle = (count: number) => {
    if (count === 0) return "დამწყები ტურისტი 🎒";
    if (count <= 3) return "ბრინჯაოს პატარა მოგზაური 🥉";
    if (count <= 6) return "ვერცხლის მამაცი მოგზაური 🥈";
    if (count < totalCountries) return "ოქროს გამოცდილი ექსპლორერი 🥇";
    return "მსოფლიოს სუპერ-ჩემპიონი გლობეტროტერი! 🏆🌍";
  };

  return (
    <div className="w-full bg-stone-50 border-2 border-stone-200/80 rounded-3xl p-5 md:p-6 shadow-sm relative overflow-hidden">
      {/* Visual background lines like physical passport paper pages */}
      <div className="absolute inset-x-0 top-0 h-4 bg-amber-500/10 border-b border-amber-500/20" />
      <div className="absolute inset-y-0 left-4 w-0.5 bg-red-100/60 border-l border-dashed border-red-200" />

      {/* Heading block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <div className="pl-4">
          <h3 className="text-xl font-sans font-extrabold text-[#78350F] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-600" />
            ჩემი პირადი პასპორტი 📖✈️
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            აქ შეგროვდება შენი მოგზაურობის ოფიციალური პასპორტის ბეჭდები!
          </p>
        </div>

        {/* Level Indicator */}
        <div className="bg-amber-100/70 border border-amber-200 rounded-2xl px-3.5 py-1.5 flex flex-col items-end">
          <span className="text-2xs uppercase tracking-wider text-amber-800 font-bold">ექსპლორერის დონე</span>
          <span className="text-xs font-bold text-amber-900 font-sans">{getExplorerTitle(visitedCountries.length)}</span>
        </div>
      </div>

      {/* Score and progress bar */}
      <div className="mb-6 bg-white border border-stone-100 rounded-2xl p-4 shadow-2xs">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-stone-600">გაგსნილი ქვეყნები:</span>
          <span className="text-sm font-extrabold text-amber-700">
            {visitedCountries.length} / {totalCountries} ({visitPercentage}%)
          </span>
        </div>
        <div className="w-full bg-stone-100 h-3.5 rounded-full overflow-hidden border border-stone-200 p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${visitPercentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        {/* Dynamic kids motivational tip */}
        <div className="mt-3 flex items-center gap-1.5 text-2xs text-[#78350F] font-bold bg-amber-50 p-2 rounded-xl">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-300 animate-pulse shrink-0" />
          <span>
            {visitedCountries.length === totalCountries
              ? "ვაშაა! შენ მოიარე მთელი დედამიწის ყველა საინტერესო ქვეყანა! შენ ნამდვილი გეოგრაფიის გმირი ხარ! 🥳🌟"
              : "იმოგზაურე მეტი, უპასუხე კითხვებს, აირჩიე მიმართულებები და შეაგროვე ყველა ბეჭედი!"}
          </span>
        </div>
      </div>

      {/* Grid of Stamps */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {Object.values(COUNTRIES).map((country) => {
          const isVisited = visitedCountries.includes(country.id);

          return (
            <motion.div
              id={`stamp-${country.id}`}
              key={country.id}
              whileHover={isVisited ? { scale: 1.05, rotate: [0, -1, 1, 0] } : {}}
              onClick={() => isVisited && onSelectCountryDirect(country.id)}
              className={`relative rounded-3xl p-3.5 flex flex-col items-center justify-center border-3 text-center transition-all ${
                isVisited
                  ? "bg-white border-amber-300 cursor-pointer shadow-md shadow-amber-100/30"
                  : "bg-stone-100/50 border-dashed border-stone-300 opacity-60"
              }`}
            >
              {/* Visited Red Rubber Stamp overlay style decoration */}
              {isVisited && (
                <motion.div
                  initial={{ scale: 2, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: -15 }}
                  transition={{ type: "spring", damping: 10, stiffness: 100 }}
                  className="absolute top-2 right-2 border-2 border-dashed border-red-500 rounded px-1 text-[8px] font-black text-red-500 uppercase tracking-wider select-none pointer-events-none"
                >
                  ნამყოფია ✓
                </motion.div>
              )}

              {/* Character stamp shape */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-2 transition-all duration-500 ${
                  isVisited ? "bg-amber-100/80 border-2 border-amber-300 border-double" : "bg-stone-200/50"
                }`}
              >
                {isVisited ? (
                  <span>{country.flag}</span>
                ) : (
                  <span className="text-stone-400">❓</span>
                )}
              </div>

              {/* Country and Capital texts */}
              <h4 className="text-xs font-bold text-stone-800 line-clamp-1">
                {isVisited ? country.nameKa : "იდუმალი მხარე"}
              </h4>
              <p className="text-[10px] text-stone-500 mt-0.5 line-clamp-1">
                {isVisited ? `კაპიტალი: ${country.capitalKa}` : `${country.continentKa}`}
              </p>

              {/* Mini visited badge footer indicator */}
              <div className="mt-2 text-3xs font-bold">
                {isVisited ? (
                  <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 inline-flex items-center gap-0.5">
                    <Check className="w-2 h-2 stroke-[3px]" /> გახსნილია
                  </span>
                ) : (
                  <span className="text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200 inline">
                    ჩაკეტილია
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
