import { useState } from "react";
import { lawsData } from "../data";
import { ChevronDown, ChevronUp, Scale, Search } from "lucide-react";
import { cn } from "../utils";
import { motion, AnimatePresence } from "motion/react";

export function Rights() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(lawsData[0].id);

  const filteredLaws = lawsData.filter(law => 
    law.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    law.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Scale className="w-8 h-8 text-[#0b4d3c]" />
        <h1 className="text-3xl font-bold text-gray-900">Rights & Laws</h1>
      </div>

      <p className="text-lg text-gray-600 mb-8">
        Information about the legal rights provided to women in Pakistan. Educate yourself on both national policies and provincial acts.
      </p>

      <div className="relative mb-8">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4d3c] focus:border-[#0b4d3c] sm:text-sm"
          placeholder="Search for laws, topics, or keywords..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredLaws.length > 0 ? (
          filteredLaws.map((law) => (
            <div 
              key={law.id} 
              className={cn(
                "border rounded-xl overflow-hidden transition-all duration-200",
                expandedId === law.id ? "border-[#0b4d3c] shadow-md ring-1 ring-[#0b4d3c]" : "border-gray-200 hover:border-gray-300 bg-white"
              )}
            >
              <button
                className="w-full px-6 py-5 flex items-start justify-between text-left focus:outline-none"
                onClick={() => setExpandedId(expandedId === law.id ? null : law.id)}
              >
                <div className="pr-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-medium",
                      law.level === "National" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"
                    )}>
                      {law.level}
                    </span>
                    {law.province && (
                      <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800 text-xs font-medium">
                        {law.province}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{law.title}</h3>
                </div>
                {expandedId === law.id ? (
                  <ChevronUp className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
                )}
              </button>

              <AnimatePresence>
                {expandedId === law.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-gray-700 mb-4">{law.description}</p>
                      <h4 className="font-medium text-gray-900 mb-2">Key Points:</h4>
                      <ul className="list-disc pl-5 space-y-1 text-gray-700">
                        {law.keyPoints.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-gray-500">No laws found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
