 import { FaTrash } from "react-icons/fa";
import type { TableColumn } from "react-data-table-component";
import { BsPencilSquare } from "react-icons/bs";


// Define an interface for your row data for type safety
interface Movie {
  _id: string;
  imageUrl: string;
  name: string;
  movieUrl: string;
  loveCount: number;
  review: string;
  category: string | string[];
}

 export const columns = (handleDelete: (id: string) => void, handleUpdate: (id: string) => void): TableColumn<Movie>[] => [
  {
    name: 'No',
    selector: (row: Movie, index?: number) => (index || 0) + 1,
    width: '50px',
  },
  {
    name: 'I  mageUrl',
    cell: (row: Movie) => <img src={row.imageUrl} alt={row.name} className="w-16 h-16 object-cover" />,
  },
  {
    name: 'name',
    selector: (row: Movie) => row.name,
    sortable: true,
  },
  {
    name: 'movieUrl',
    cell: (row: Movie) => <a href={row.movieUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{row.movieUrl}</a>,
  },
  {
    name: 'loveCount',
    selector: (row: Movie) => row.loveCount,
    sortable: true,
  },
  {
    name: 'review',
    cell: (row: Movie) => <div className="truncate w-48">{row.review}</div>,
  },
  {
    name: 'category',
    selector: (row: Movie) => Array.isArray(row.category) ? row.category.join(', ') : row.category,
  },
    {
    name: 'Action',
    cell: (row: Movie) => (
      <div className="flex gap-4">
        <button onClick={() => handleUpdate(row._id)} className="text-xl cursor-pointer">
         
        <BsPencilSquare color="blue" />
      </button>
        <button onClick={() => handleDelete(row._id)} className="text-xl cursor-pointer">
         
        <FaTrash color="red" />
      </button>
      
      </div>
        
      
    ),
    ignoreRowClick: true,
    allowOverflow: true,
    button: true,
  },
]