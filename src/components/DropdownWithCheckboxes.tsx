import React, { useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../store/headerSlice';


const DropdownWithCheckboxes: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
 
    const dispatch = useDispatch();

    
  const handleCheckedValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const isChecked = event.target.checked;

    if(isChecked) {
        setSelectedItems([...selectedItems, value]);
        dispatch(addItem(value));
    }else {
        setSelectedItems(selectedItems.filter(item => item !== value));
        dispatch(removeItem(value));
    }
  }

  console.log(selectedItems);

  return (
    <div className="relative inline-block text-left ">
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
            <li>
              <div className="flex items-center">
                <input id="checkbox-item-1" value="option1"  onChange={handleCheckedValue} type="checkbox" className="w-4 h-4"/>
                <label htmlFor="checkbox-item-1"   className="ms-2">Option 1</label>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <input id="checkbox-item-2" value="option2" onChange={handleCheckedValue}  type="checkbox" className="w-4 h-4"/>
                <label htmlFor="checkbox-item-2" className="ms-2">Option 2</label>
              </div>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropdownWithCheckboxes;
