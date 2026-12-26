import Navbar from "./components/layout/Navbar.tsx";
import Footer from "./components/layout/Footer.tsx";
import Home from "./pages/Home.tsx";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main><Home /></main>
      <Footer />
    </div>
  );
}