import { BrowserRouter,Routes, Route, Outlet, } from "react-router-dom";
import { AuthProvider } from "./context/authcontext.jsx";
import Signup from "./Body/Signup.jsx";
import LogIn from "./Body/Login.jsx";
import WelcomePage from "./Body/Welcome.jsx";
import Dashboard from "./Body/Dashboard.jsx";
import Sidebar from "./components/sidebar.jsx";
import Products from "./pages/product.jsx";
import Sales from "./pages/sales.jsx";
import LowStock from "./pages/low-stock.jsx";
import Reports from "./pages/Report.jsx";
import Debtors from "./pages/Debtor.jsx";
import Settings from "./pages/Setting.jsx";
import Feature from "./Body/feature.jsx";
import About from "./Body/About.jsx";
import Contact from "./Body/contact.jsx";


function DashboardLayout() {
  return( 
    <div className="app-layout">
      <Sidebar/>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}


function App() {

  return (
    <AuthProvider>
    <BrowserRouter>
     <Routes>
       <Route path="/" element={<WelcomePage />} />
       <Route path="/signup" element={<Signup />} />
       <Route path="/logIn" element={<LogIn />} />
       <Route path="/feature" element={<Feature />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      <Route element={ <DashboardLayout />} >

      <Route path="/dashboard" element={ <Dashboard/> } />
      <Route path="/products" element={ <Products/> } />
      <Route path="/sales" element={ <Sales/> } />
      <Route path="/low-stock" element={ <LowStock/> } />
      <Route path="/reports" element={ <Reports/> } />
      <Route path="/debtors" element={ <Debtors/> } />
      <Route path="/settings" element={ <Settings/> } />
      </Route>
            
     </Routes>
    </BrowserRouter>
    </AuthProvider>
   
  );
}

export default App;
