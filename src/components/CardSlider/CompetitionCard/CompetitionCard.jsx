import formatLabel from "@/utils/formattitle";
import { Bookmark, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CompetitionCard = ({ data }) => {
  const {
    company,
    postedTime,
    position,
    tags,
    rate,
    location,
    applyLink,
    logo,
    id
  } = data;

  

  const navigate = useNavigate();
  const handleclick=(id , title)=>{
    const newtitle = formatLabel(title);
    navigate(`/competition/${newtitle}/${id}`);
  }

  return (
    <div className="w-70 max-w-sm">
      <div className="max-w-sm bg-white p-4 rounded-2xl shadow border border-gray-100 relative">
        {/* Top row */}
        <div className="flex justify-between items-start mb-4">
          <img src={logo} alt={company} className="w-8 h-8 rounded" />
          <Bookmark className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
        </div>

        {/* Company Info */}
        <div className="mb-1 text-sm text-gray-700 font-medium">{company}</div>
        <div className="text-xs text-gray-400 mb-2">{postedTime}</div>

        {/* Role Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{position}</h3>

        {/* Tags */}
        <div className="flex gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-gray-100 text-gray-800 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <hr className="my-2 border-gray-200" />

        {/* Bottom row */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-sm font-semibold text-gray-900">{rate}</p>
            <p className="text-xs text-gray-500">{location}</p>
          </div>
          <button
            onClick={()=>handleclick(id ,position )}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg transition-all"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompetitionCard;

//   <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white p-4 flex flex-col justify-between gap-4 border border-gray-200">
//   {/* Top */}
//   <div className="flex justify-between items-start">
//     <p className="text-sm font-semibold text-gray-800">{price}</p>
//     <Bookmark className="w-5 h-5 text-gray-500 hover:text-black" />
//   </div>

//   {/* Title */}
//   <h2 className="text-xl font-semibold text-gray-900">{title}</h2>

//   {/* Navigation Dots */}
//   <div className="flex justify-center space-x-1">
//     <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
//     <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
//     <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
//     <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
//   </div>

//   {/* Arrow */}
//   <div className="flex justify-end">
//     <ArrowRight className="h-5 w-5 text-gray-600 hover:text-black" />
//   </div>

//   {/* Bottom */}
//   <div className="flex items-center justify-between bg-gray-100 p-3 rounded-xl mt-2">
//     <div className="flex items-center space-x-2">
//       <img src={logo} alt={company} className="w-6 h-6" />
//       <p className="text-sm font-medium text-gray-800">{title}</p>
//     </div>
//     <a
//       href={viewLink}
//       className="px-4 py-1 text-sm bg-black text-white rounded-full hover:bg-gray-800"
//     >
//       View
//     </a>
//   </div>
// </div>
