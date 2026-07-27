import { useState } from "react";
import { helplinesData } from "../data";
import { PhoneCall, MapPin, ExternalLink, Search } from "lucide-react";

export function Helplines() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"All" | "Government" | "NGO" | "Emergency">("All");

  const filteredHelplines = helplinesData.filter(h => {
    const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          h.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || h.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <PhoneCall className="w-8 h-8 text-[#0b4d3c]" />
        <h1 className="text-3xl font-bold text-gray-900">Helplines & NGOs</h1>
      </div>

      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Access verified contact information for emergency services, government helplines, and non-profit organizations operating across Pakistan to support women.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4d3c] focus:border-[#0b4d3c] sm:text-sm"
            placeholder="Search organizations or helplines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
          {["All", "Emergency", "Government", "NGO"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filterType === type 
                  ? "bg-[#0b4d3c] text-white" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHelplines.length > 0 ? (
          filteredHelplines.map((helpline) => (
            <div key={helpline.id} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  helpline.type === "Emergency" ? "bg-red-100 text-red-800" :
                  helpline.type === "Government" ? "bg-blue-100 text-blue-800" :
                  "bg-green-100 text-green-800"
                }`}>
                  {helpline.type}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{helpline.name}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{helpline.description}</p>
              
              <div className="pt-4 border-t border-gray-100">
                <a 
                  href={`tel:${helpline.number}`} 
                  className="flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-gray-100 text-[#0b4d3c] font-bold py-3 rounded-lg border border-gray-200 transition-colors"
                >
                  <PhoneCall className="w-5 h-5" />
                  {helpline.number}
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-gray-500">No helplines found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
