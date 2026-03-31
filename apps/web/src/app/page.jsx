import React, { useState } from "react";
import { User } from "lucide-react";

const HomeTab = () => (
  <div className="flex-1 p-4 space-y-4 font-sans">
    {/* App Header */}
    <div className="border border-black p-4 text-center text-black">MOVEzy</div>

    {/* Search Bar */}
    <div className="border border-black p-3 text-black">
      Search for a destination...
    </div>

    {/* Locations */}
    <div className="space-y-2">
      <div className="border border-black p-3 text-black">
        Current Location: Borivali
      </div>
      <div className="border border-black p-3 text-black">
        Destination: Nalasopara
      </div>
    </div>

    {/* Route List */}
    <div className="space-y-4 pt-4">
      <div className="text-sm font-bold uppercase tracking-widest">
        Available Routes
      </div>
      {[
        { name: "Western Line", eta: "4 min", crowd: "Low" },
        { name: "Bus 201", eta: "12 min", crowd: "High" },
        { name: "Harbour Line", eta: "15 min", crowd: "Medium" },
      ].map((route, i) => (
        <div
          key={i}
          className="border border-black p-4 flex flex-col space-y-2"
        >
          <div className="flex justify-between items-center">
            <span className="font-bold">{route.name}</span>
            <div className="border border-black px-2 py-1 text-xs">
              ETA: {route.eta}
            </div>
          </div>
          <div className="text-xs uppercase">[ Crowd: {route.crowd} ]</div>
        </div>
      ))}
    </div>
  </div>
);

const MapTab = () => (
  <div className="flex-1 p-4 space-y-4 font-sans flex flex-col">
    <div className="flex-1 border border-black bg-gray-200 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center text-gray-500 uppercase text-xs">
        Map Area Placeholder
      </div>

      {/* Route Line */}
      <div className="absolute top-1/2 left-1/4 right-1/4 h-0 border-t-2 border-black border-dashed" />

      {/* Markers */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center">
        <div className="w-4 h-4 border border-black bg-white rounded-full mb-1" />
        <span className="text-[10px] font-bold bg-white border border-black px-1">
          START
        </span>
      </div>

      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 translate-x-1/2 flex flex-col items-center">
        <div className="w-4 h-4 border border-black bg-white rounded-full mb-1" />
        <span className="text-[10px] font-bold bg-white border border-black px-1">
          DESTINATION
        </span>
      </div>

      {/* Train/Bus Icons (Square boxes) */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -mt-1 w-3 h-3 border border-black bg-black" />
      <div className="absolute top-1/2 right-1/2 -translate-y-1/2 -mt-1 w-3 h-3 border border-black bg-white" />
    </div>

    <div className="border border-black p-3 text-sm">
      Route Details: 45 mins total travel time
    </div>
  </div>
);

const AlertsTab = () => (
  <div className="flex-1 p-4 space-y-4 font-sans">
    <div className="text-sm font-bold uppercase tracking-widest mb-4">
      Service Alerts
    </div>
    <div className="space-y-3">
      <div className="border border-black p-4">
        <div className="font-bold mb-1">Safety Alert Placeholder</div>
        <div className="text-xs">
          Security update at Borivali station. Please follow staff instructions.
        </div>
      </div>
      <div className="border border-black p-4">
        <div className="font-bold mb-1">Delay Alert Placeholder</div>
        <div className="text-xs">
          15 min delay on Central Line due to technical signaling issues.
        </div>
      </div>
      <div className="border border-black p-4">
        <div className="font-bold mb-1">Overcrowding Warning Placeholder</div>
        <div className="text-xs">
          High passenger volume reported at Dadar platform 4. Consider alternate
          routes.
        </div>
      </div>
    </div>
  </div>
);

const ProfileTab = () => (
  <div className="flex-1 p-4 space-y-8 font-sans flex flex-col items-center">
    {/* User Icon Placeholder */}
    <div className="w-24 h-24 border border-black flex items-center justify-center mt-8">
      <User size={48} strokeWidth={1.5} className="text-black" />
    </div>

    <div className="w-full space-y-3">
      <button className="w-full border border-black p-4 text-left font-bold hover:bg-gray-100">
        Travel history
      </button>
      <button className="w-full border border-black p-4 text-left font-bold hover:bg-gray-100">
        Saved routes
      </button>
      <button className="w-full border border-black p-4 text-left font-bold hover:bg-gray-100">
        Settings
      </button>
    </div>

    <div className="mt-auto w-full border border-black p-3 text-center text-xs uppercase tracking-tighter">
      App Version 0.1.0-alpha (Wireframe)
    </div>
  </div>
);

export default function TransitWireframe() {
  const [activeTab, setActiveTab] = useState("Home");

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return <HomeTab />;
      case "Map":
        return <MapTab />;
      case "Alerts":
        return <AlertsTab />;
      case "Profile":
        return <ProfileTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-mono">
      {/* Mobile Container */}
      <div className="max-w-[400px] w-full mx-auto h-[850px] overflow-hidden flex flex-col border-2 border-black bg-white relative">
        {/* Status Bar Mock */}
        <div className="h-6 border-b border-black flex justify-end items-center px-4">
          <div className="flex space-x-1">
            <div className="w-3 h-2 border border-black" />
            <div className="w-2 h-2 border border-black" />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">{renderContent()}</div>

        {/* Bottom Navigation */}
        <div className="h-16 border-t border-black flex">
          {["Home", "Map", "Alerts", "Profile"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 flex flex-col items-center justify-center text-[10px] font-bold uppercase transition-colors ${
                activeTab === tab
                  ? "bg-black text-white"
                  : "text-black bg-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
