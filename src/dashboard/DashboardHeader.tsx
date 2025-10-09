import React, { useState } from "react";
import TextField from "@mui/material/TextField";

import { Link, Outlet } from "react-router-dom";
import Dashboard from "./Dashboard";
import { useLocation } from "react-router-dom";

import { MdDashboard } from "react-icons/md";
import { MdLocalMovies } from "react-icons/md";
import { MdCategory } from "react-icons/md";


const DashboardHeader: React.FC = () => {
  const location = useLocation();

  const linkStyle = (path: string) => ({
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    fontWeight: location.pathname === path ? "bold" : "normal",
    color: location.pathname === path ? "blue" : "white",
    textDecoration: "none",
    fontSize: "25px",
    fontFamily: "ui-serif",
  });

  const btnStyle = (path: string) => ({
    backdropFilter: location.pathname === path ? "blur(10px)" : "",
    WebkitBackdropFilter: location.pathname === path ? "blur(10px)" : "",
    border:
      location.pathname === path ? "1px solid rgba(255, 255, 255, 0.3)" : "",
    boxShadow: location.pathname === path ? "0 4px 6px rgba(0, 0, 0, 0.1)" : "",
    transition:
      location.pathname === path
        ? "transform 0.3s ease, box-shadow 0.3s ease"
        : "",
    fontWeight: location.pathname === path ? "bold" : "normal",
    color: location.pathname === path ? "blue" : "white",
    borderRadius: "100%",
    padding: "10px",
  });

  return (
    <div className="bg-blue-500">
      <nav className="w-[95%] mx-auto py-5 ">
        {/* <div className='flex justify-between items-center py-5 border border-b-white shadow shadow-white' style={linkStyle("/")}> */}
        <div
          className="flex justify-between  items-center py-5 bg-white  bg-opacity-30 pl-4 py-1 rounded-full"
          style={linkStyle("/")}
        >
          <div className="flex items-center gap-3 ml-5">
            <p className="text-2xl font-bold text-white">Logo</p>
          </div>

          <div className="mr-5">
            <TextField
              id="standard-search"
              label="Search field"
              type="search"
              variant="standard"
              sx={{
                // Label (ဥပမာ: Search field) ၏ အရောင်ကို ပြောင်းရန်
                "& .MuiInputLabel-root": {
                  color: "white",
                },
                // Input ထဲမှာ ရိုက်ထည့်သော စာလုံး၏ အရောင်ကို ပြောင်းရန်
                "& .MuiInputBase-input": {
                  color: "white",
                },
                // Default အနေအထားရှိ Underline ၏ အရောင်ကို ပြောင်းရန်
                "& .MuiInput-underline:behtmlFore": {
                  borderBottomColor: "white",
                },
                // Hover လုပ်ထားချိန် (မောက်စ်တင်ထားချိန်) Underline ၏ အရောင်ကို ပြောင်းရန်
                "& .MuiInput-underline:hover:not(.Mui-disabled):behtmlFore": {
                  borderBottomColor: "white",
                },
                // Focus လုပ်ထားချိန် (နှိပ်လိုက်ချိန်) Underline ၏ အရောင်ကို ပြောင်းရန်
                "& .MuiInput-underline:after": {
                  borderBottomColor: "white",
                },
              }}
            />
          </div>
        </div>

        <div className="flex flex-1">
          <div className={`w-[15%] h-screen ml-5 lg:block hidden`}>
            <div className="mt-5 flex flex-col gap-5">
              <Link
                to="/dashboard"
                className="bg-white bg-opacity-30 pl-4 py-1 rounded-full "
                style={linkStyle("/dashboard")}
              >
                Dashboard
              </Link>
              <Link
                to="/dashboard/movie-category"
                className="bg-white bg-opacity-30 pl-4 py-1 rounded-full "
                style={linkStyle("/dashboard/movie-category")}
              >
                Category
              </Link>
              <Link
                to="/dashboard/movie-table"
                className="bg-white bg-opacity-30 pl-4 py-1 rounded-full "
                style={linkStyle("/dashboard/movie-table")}
              >
                Movies
              </Link>
            </div>
          </div>

          <div className="w-full md:w-[85%] h-full mx-auto">{<Outlet />}</div>
        </div>

        <div
          className="lg:hidden mt-5 mx-auto w-full bg-white bg-opacity-30 pl-4 py-1 rounded-full"
          style={linkStyle("/")}
        >
          <div className="flex justify-around items-center">
            <Link to="/dashboard" style={btnStyle("/dashboard")}>
              <MdDashboard className="text-[60px] " />
            </Link>
            <Link to="/dashboard/movie-category" style={btnStyle("/dashboard/movie-category")}>
              <MdCategory className="text-[60px] " />
            </Link>
            <Link
              to="/dashboard/movie-table"
              className=""
              style={btnStyle("/dashboard/movie-table")}
            >
              <MdLocalMovies className="text-[60px] " />
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default DashboardHeader;
