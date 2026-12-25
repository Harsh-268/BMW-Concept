import Navbar from "./components/layout/Navbar.tsx";
import Footer from "./components/layout/Footer.tsx";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>{/* Page content */}</main>
      <Footer />
    </div>
  );
}