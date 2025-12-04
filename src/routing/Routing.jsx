import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Payments from "../pages/Payments";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";
import Analytics from "../pages/Analytics";
import ContactMessages from "../pages/UserContact";
import CountryManagement from "../pages/AddCountry";

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/settings" element={<Settings />} />
         <Route path="/analytics" element={<Analytics />} />
         <Route path="/contact" element={<ContactMessages />} />
         <Route path="/country" element={< CountryManagement />} />
        <Route path="404" element={<NotFound />} />
        ContactMessages
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
