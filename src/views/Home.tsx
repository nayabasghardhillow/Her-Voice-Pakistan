import { ArrowRight, Shield, BookOpen, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          Know Your Rights. <br className="hidden md:block" />
          <span className="text-[#0b4d3c]">Protect Your Future.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Empowering women across Pakistan with access to vital information, 
          direct connections to NGOs, and secure, anonymous legal assistance.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/chat" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0b4d3c] hover:bg-[#083b2e] text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            <Shield className="w-5 h-5" />
            Get Secure Legal Help
          </Link>
          <Link to="/rights" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors">
            <BookOpen className="w-5 h-5" />
            Explore Your Rights
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-6">
            <BookOpen className="w-6 h-6 text-[#0b4d3c]" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Laws & Policies</h3>
          <p className="text-gray-600 mb-6">
            Understand national and provincial laws designed to protect women in the workplace, at home, and online.
          </p>
          <Link to="/rights" className="text-[#0b4d3c] font-semibold flex items-center gap-1 hover:underline">
            Read More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-6">
            <PhoneCall className="w-6 h-6 text-[#0b4d3c]" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Helplines & NGOs</h3>
          <p className="text-gray-600 mb-6">
            A verified directory of government helplines, shelters, and non-profit organizations offering immediate aid.
          </p>
          <Link to="/helplines" className="text-[#0b4d3c] font-semibold flex items-center gap-1 hover:underline">
            Find Help <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-6">
            <Shield className="w-6 h-6 text-[#0b4d3c]" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Anonymous Chat</h3>
          <p className="text-gray-600 mb-6">
            Speak to a legal representative confidentially. Your identity and messages are protected.
          </p>
          <Link to="/chat" className="text-[#0b4d3c] font-semibold flex items-center gap-1 hover:underline">
            Start Chat <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-2xl p-8 md:flex items-center justify-between">
        <div className="mb-6 md:mb-0 md:mr-8">
          <h3 className="text-2xl font-bold text-red-800 mb-2">Emergency Panic Button</h3>
          <p className="text-red-700">
            If you are in immediate physical danger, use the Panic Button located in the bottom right corner of your screen. 
            It will instantly share your GPS location with emergency responders.
          </p>
        </div>
        <div className="shrink-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Shield className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
