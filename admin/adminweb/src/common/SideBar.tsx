import { useState, type ReactNode } from "react";
import { FaRegDotCircle } from "react-icons/fa";
import { IoMdText } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { NavLink } from "react-router-dom";

export interface TabData {
    id: number;
    nameHead: string;
    icon: ReactNode;
    subHead1: string;
    subHead2: string;
    linkInsert: string;
    linkView: string;
}

export const tabData: TabData[] = [
    {
        id: 1,
        nameHead: "Users",
        icon: <IoMdText />,
        subHead1: "Contact Enquiry",
        subHead2: "News Letter",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 2,
        nameHead: "Colors",
        icon: <IoMdText />,
        subHead1: "Insert Colors",
        subHead2: "View Color",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 3,
        nameHead: "Material",
        icon: <IoMdText />,
        subHead1: "Add Material",
        subHead2: "View Material",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 4,
        nameHead: "Parent Category",
        icon: <IoMdText />,
        subHead1: "Add Catgeory",
        subHead2: "View Category",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 5,
        nameHead: "Sub Category",
        icon: <IoMdText />,
        subHead1: "Add SubCategory",
        subHead2: "View SubCategory",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 6,
        nameHead: "Sub sub Category",
        icon: <IoMdText />,
        subHead1: " Add Sub sub Category",
        subHead2: "View Sub sub Category",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 7,
        nameHead: "Product",
        icon: <IoMdText />,
        subHead1: "Add Product",
        subHead2: "View Product",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 8,
        nameHead: "Why Choose Us",
        icon: <IoMdText />,
        subHead1: "Add Question",
        subHead2: "View Question",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 9,
        nameHead: "Slider",
        icon: <IoMdText />,
        subHead1: "Add Slider",
        subHead2: "View Slider",
        linkInsert: '',
        linkView: '',
    },
    {
        id: 10,
        nameHead: "Country",
        icon: <IoMdText />,
        subHead1: "Add Country",
        subHead2: "View County",
        linkInsert: '',
        linkView: '',
    },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {

    const [viewTab, setViewTab] = useState<number | null>(null);

    return (
        <div className="bg-white w-full relative">

            {/* Mobile Close Button */}
            {isOpen && onClose && (
                <button
                    onClick={onClose}
                    className="lg:hidden absolute top-4 right-4 text-2xl text-gray-700 hover:text-red-500 transition-colors z-10"
                    aria-label="Close sidebar"
                >
                    <IoClose />
                </button>
            )}

            <div>
                <h2 className="p-4 font-bold text-base sm:text-lg text-center">Admin Dashboard</h2>
            </div>

            <div className="bg-gray-200 p-2 sm:p-3 cursor-pointer m-3 sm:m-4 hover:bg-gray-300 transition-colors">
                <h2 className="text-center text-sm sm:text-base"><NavLink to={`/`} >Dashboard</NavLink> </h2>
            </div>

            {/* Tabs */}
            {
                tabData.map((item, index) => (
                    <div key={item.id} className="m-3 sm:m-4 hover:bg-gray-200 bg-gray-100 duration-300 p-3 sm:p-4 cursor-pointer" onMouseEnter={() => setViewTab(index)}
                        onMouseLeave={() => setViewTab(null)}>
                        <div>
                            <h3 className="font-medium flex gap-2 items-center text-sm sm:text-base">
                                {item.icon}
                                {item.nameHead}
                            </h3>
                        </div>

                        {viewTab === index && (
                            <div className="mt-2 sm:mt-3 pl-2">

                                <NavLink to="/contactEnquiry">
                                    <h4 className="flex items-center gap-2 hover:text-blue-400 mt-2 text-xs sm:text-sm">
                                        <FaRegDotCircle />
                                        {item.subHead1}
                                    </h4>
                                </NavLink>

                                <NavLink to="/newsLetters">
                                    <h4 className="flex items-center gap-2 hover:text-blue-400 mt-2 text-xs sm:text-sm">
                                        <FaRegDotCircle />
                                        {item.subHead2}
                                    </h4>
                                </NavLink>

                            </div>
                        )}

                    </div>
                ))}

        </div>
    );
}
