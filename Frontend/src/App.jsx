
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from "react-router-dom";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import References from "./pages/References";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminServices from "./pages/admin/Services";
import AdminProjects from "./pages/admin/Projects";
import AdminReferences from "./pages/admin/References";
import VisitorTracker from "./components/VisitorTracker"; 
import {PortfolioProvider} from "./data/PortfolioData";
import AdminMessages from "./pages/admin/Messages";
function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#f7f4f0] text-[#292624] flex flex-col">
    
     <VisitorTracker />
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <PortfolioProvider>
    <BrowserRouter>
      <Routes>

        {/* Public Portfolio */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/references" element={<References />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="references" element={<AdminReferences />} />
          <Route path="messages" element={<AdminMessages />} />
        </Route>

      </Routes>
    </BrowserRouter>
    </PortfolioProvider>
  );
}

export default App;
