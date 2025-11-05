import { Toaster } from "@/components/ui/sonner";
import React from "react";
import { Outlet } from "react-router-dom";
export const AuthLayout = () => {
  return (
    <div>
      <Outlet />
      <Toaster
        position="top-center"
        gutter={8}
        toastOptions={{
          className: "",
          duration: 5000,
          
        }}
      />
    </div>
  );
};
