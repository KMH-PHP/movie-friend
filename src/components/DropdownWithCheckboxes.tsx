import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCategory } from "../dashboard/category/service/getCategory";
import { useBearStore } from "../store/store";


const DropdownWithCheckboxes: React.FC = () => {
  const [open, setOpen] = useState(false);
  // const [selectedItems, setSelectedItems] = useState<string[]>([]);
     

    const { data: categories, isLoading } = useQuery({
      queryKey: ['category'],
      queryFn: getCategory
    })

    const {setSelectedCategories, selectedCategories} = useBearStore(state => state)


    const handleSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  const checked = e.target.checked;

  if (checked) {
    // checked => add to array
    setSelectedCategories([...selectedCategories, value]);
  } else {
    // unchecked => remove from array
    setSelectedCategories(selectedCategories.filter((item) => item !== value));
  }
};

    
  return (
    <div className="relative inline-block text-left ">
         {/* <button onClick={() => {
        increase(1)
      }}>Bear count - {bears}</button>                                         */}
      <button
        onClick={() => setOpen(!open)}
        className="text-white font-medium 
                   rounded-lg text-md pr-3  md:py-2.5 inline-flex items-center md:text-[25px] font-serif "
                  
        type="button"
      >
        Category
        <svg className="w-2.5 h-2.5 ms-3" fill="none" viewBox="0 0 10 6">
          <path
            stroke="currentColor"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute mt-2 z-10 w-38 bg-linear-[#081c3d_5%,#081c3d_60%] divide-y divide-gray-100 rounded-lg shadow ">
          <ul className="p-3 space-y-3 text-sm text-gray-700 border border-white rounded-xl text-white font-medium font-serif" aria-labelledby="dropdownCheckboxButton">
            {categories ? categories.map((c) =>  <li>
              <div className="flex items-center">
                <input id="checkbox-item-1" value={c.categoryName} checked={selectedCategories.includes(c.categoryName)} onChange={handleSelected}  type="checkbox" className="w-4 h-4"/>
                <label htmlFor="checkbox-item-1"   className="ms-2">{c.categoryName}</label>
              </div>
            </li>) : ""}
           
           
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropdownWithCheckboxes;
