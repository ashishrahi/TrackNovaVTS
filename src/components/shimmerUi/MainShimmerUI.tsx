import react from "react";

export default function MainShimmerUi(){
   
        return (
            <div className="flex h-screen">
              {/* Left Sidebar Navigation */}
              <div className="w-64 bg-gray-200 animate-pulse p-4">
                <div className="h-16 bg-gray-300 rounded mb-4"></div>
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-10 bg-gray-300 rounded"></div>
                  ))}
                </div>
              </div>
        
              <div className="flex-1 flex flex-col">
                {/* Top Header */}
                <div className="h-16 bg-gray-200 animate-pulse flex items-center p-4">
                  <div className="h-8 w-64 bg-gray-300 rounded mr-auto"></div>
                  <div className="h-8 w-32 bg-gray-300 rounded"></div>
                </div>
        
                {/* Main Content Area */}
                <div className="flex-1 p-4 bg-white">
                  {/* Tabs */}
                  <div className="h-10 bg-gray-200 animate-pulse rounded mb-4 flex space-x-4 items-center">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-6 w-20 bg-gray-300 rounded"></div>
                    ))}
                  </div>
        
                  {/* Circular Charts */}
                  <div className="grid grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-gray-200 animate-pulse rounded-lg p-4">
                        <div className="h-6 bg-gray-300 rounded w-1/2 mb-4"></div>
                        <div className="flex justify-center">
                          <div className="w-48 h-48 bg-gray-300 rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
        
                  {/* Bottom Details */}
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="h-20 bg-gray-200 animate-pulse rounded"></div>
                    <div className="h-20 bg-gray-200 animate-pulse rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          );
    
}