import React from "react";
import Navbar from "./components/Navbar";
import MainRoutes from "./Routes/MainRoutes";

function App() {
  return (
    <>
      <Navbar />
  <div className="min-h-screen bg-white p-2 sm:p-8 overflow-x-hidden min-w-0">
        <MainRoutes />
      </div>
    </>
  );
}

export default App;
