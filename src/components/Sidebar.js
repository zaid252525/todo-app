import React from 'react';
import {NavLink} from 'react-router-dom';
import{
    AiFillFileText,
    AiOutlineFileText,
} from "react-icons/ai";
import { GoHome, GoHomeFill } from "react-icons/go";
import { PiBookmark, PiBookmarkFill } from "react-icons/pi";
import { FiSettings } from "react-icons/fi";


function Sidebar() {
  return (
<nav className="w-56 bg-white rounded-2x1 p-6 shadow flex flex-col h-screen justify-between" style={{minHeight: "100vh" }}>
    <div>
        <h1 className="text-x1 font-semibold mb-8">StudyFlow</h1>
        <ul className='space-y-2 text-gray-700'>
            <li>
                <NavLink
                to="/"
                end
                className={({ isActive}) => 
                    `flex items-center gap-2 px-3 py-2 rounded-full ${
                        isActive ? "bg-gray-100 font-semibold text-black" : "hover:text-gray-600"
                    }`
                }
            >
                {({isActive}) => 
                isActive ? (
                    <>
                    <GoHomeFill className="w-5 h-5" />
                    Dashboard
                    </>
                ) : (
                    <>
                    <GoHome className="w-5 h-5" />
                    Dashboard
                    </>
                )
            }
            </NavLink>
            </li>
        
         <li>
                <NavLink
                to="/notes"
                end
                className={({ isActive}) => 
                    `flex items-center gap-2 px-3 py-2 rounded-full ${
                        isActive ? "bg-gray-100 font-semibold text-black" : "hover:text-gray-600"
                    }`
                }
            >
                {({isActive}) => 
                isActive ? (
                    <>
                    <AiOutlineFileText className="w-5 h-5" />
                    Notes
                    </>
                ) : (
                    <>
                    <AiFillFileText className="w-5 h-5" />
                    Notes
                    </>
                )
            }
            </NavLink>
            </li>
        
         <li>
                <NavLink
                to="/resources"
                end
                className={({ isActive}) => 
                    `flex items-center gap-2 px-3 py-2 rounded-full ${
                        isActive ? "bg-gray-100 font-semibold text-black" : "hover:text-gray-600"
                    }`
                }
            >
                {({isActive}) => 
                isActive ? (
                    <>
                    <PiBookmarkFill className="w-5 h-5" />
                    Resources
                    </>
                ) : (
                    <>
                    <PiBookmark className="w-5 h-5" />
                    Resources
                    </>
                )
            }
            </NavLink>
            </li>
        
         <li>
                <NavLink
                to="/settings"
                end
                className={({ isActive}) => 
                    `flex items-center gap-2 px-3 py-2 rounded-full ${
                        isActive ? "bg-gray-100 font-semibold text-black" : "hover:text-gray-600"
                    }`
                }
            >
                <FiSettings className='w-5 h-5' />
               <span>Settings</span>
            </NavLink>
            </li>
        </ul>
        
    </div>
     </nav>
  );
}

export default Sidebar;