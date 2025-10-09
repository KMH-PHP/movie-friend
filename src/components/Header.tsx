import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import TextField from "@mui/material/TextField";

import { TfiMenu } from "react-icons/tfi";
import DropdownWithCheckboxes from "./DropdownWithCheckboxes";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();
  const linkStyle = (path: string) => ({
    marginRight: "1rem",
    fontWeight: location.pathname === path ? "bold" : "normal",
    color: location.pathname === path ? "blue" : "white",
    textDecoration: "none",
    fontSize: "25px",
    fontFamily: "ui-serif",
  });

  const linkStyleMobile = (path: string) => ({
    marginRight: "1rem",
    fontWeight: location.pathname === path ? "bold" : "normal",
    color: location.pathname === path ? "blue" : "white",
    textDecoration: "none",
    fontSize: "16px",
    fontFamily: "ui-serif",
  });

  return (
    <nav>
      <div className="flex justify-around  items-center py-5  shadow shadow-blue-600">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <TfiMenu className="text-3xl text-white md:hidden" />
          </button>

          <p className="text-2xl font-bold text-white">Logo</p>
        </div>
        <div className="hidden md:block">
          <Link to="/" style={linkStyle("/")}>
            Home
          </Link>
          <Link to="/movie" style={linkStyle("/movie")}>
            Movie
          </Link>

          <DropdownWithCheckboxes />
        </div>

        <div>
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
                color: "blue",
              },
              // Default အနေအထားရှိ Underline ၏ အရောင်ကို ပြောင်းရန်
              "& .MuiInput-underline:behtmlFore": {
                borderBottomColor: "blue",
              },
              // Hover လုပ်ထားချိန် (မောက်စ်တင်ထားချိန်) Underline ၏ အရောင်ကို ပြောင်းရန်
              "& .MuiInput-underline:hover:not(.Mui-disabled):behtmlFore": {
                borderBottomColor: "blue",
              },
              // Focus လုပ်ထားချိန် (နှိပ်လိုက်ချိန်) Underline ၏ အရောင်ကို ပြောင်းရန်
              "& .MuiInput-underline:after": {
                borderBottomColor: "blue",
              },
            }}
          />
        </div>
      </div>

      {isMenuOpen ? (
        <div className="w-[95%] mx-auto  mt-3  border border-white rounded-md md:hidden">
          <ul className="m-3">
            <li>
              <Link to="/" style={linkStyleMobile("/")}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/movie" style={linkStyleMobile("/movie")}>
                Movie
              </Link>
            </li>
            <li>
              <DropdownWithCheckboxes />
            </li>
          </ul>
        </div>
      ) : (
        ""
      )}
    </nav>
  );
};

export default Header;
