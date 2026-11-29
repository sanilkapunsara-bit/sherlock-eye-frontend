import { Routes, Route } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import Landing from "@/pages/Landing";
import Lookup from "@/pages/Lookup";
import Wall from "@/pages/Wall";
import Report from "@/pages/Report";
import { Login, Register } from "@/pages/Auth";
import Account from "@/pages/Account";
import Admin from "@/pages/Admin";
import { Privacy, Terms } from "@/pages/Legal";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/lookup" element={<Lookup />} />
        <Route path="/wall" element={<Wall />} />
        <Route path="/report" element={<Report />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Route>
    </Routes>
  );
}
