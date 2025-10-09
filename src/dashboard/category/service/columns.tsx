import type { TableColumn } from "react-data-table-component";
import { FaTrash } from "react-icons/fa";

interface Category {
    _id: string;
    categoryName: string;    
}



export const columns = (handleDelete: (id: string) => void): TableColumn<Category>[] => [
    {
        name: 'No',
        selector: (row: Category, index?: number) => (index || 0) + 1,
        width: '50px'  
    },
    {
        name: 'Category Name',
        selector: (row: Category) => row.categoryName
    },
    {
        name: 'Action',
        cell: (row: Category) => (
            
          <button onClick={() => handleDelete(row._id)}>
             
            <FaTrash color="red" />
          </button>
        ),
        ignoreRowClick: true,
        allowOverflow: true,
        button: true,
      },
]