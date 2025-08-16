import React from 'react'
import logo from '../assets/logo.png';

import { FaSearch } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingBag } from "react-icons/md";

const Header = () => {

  const navItems = [
    "Hafta tovarlari",
    "Elektronika",
    "Maishiy texnika",
    "Kiyim",
    "Poyabzallar",
    "Aksessuarlar",
    "Go‘zallik va parvarish",
    "Salomatlik",
    "Uy-ro‘zg‘or buyumlari",
    "Qurilish va ta’mirlash",
    "Yana",
  ];

  return (
    <header>
        <nav className='flex justify-between items-center p-4 bg-[#DEE0E5] text-white'>
            <ul className='flex space-x-4 text-black font-medium'>
                <li className='flex justify-center items-center'><LuMapPin /> Toshkent</li>
                <li>Topshirish punktlari</li>
            </ul>

            <ul className='flex space-x-4 text-black font-medium'>
              <li className='text-[#7F4DFF]'>Sotuvchi bo‘lish</li>
              <li className='text-[#7F4DFF]'>Topshirish punktini ochish</li>
              <li>Savol-javob</li>
              <li>Buyurtmalarim</li>
            </ul>
        </nav>

        <nav className='flex justify-center items-center space-x-5 p-4 bg-white'>
          <div className='flex items-center'>
            <img src={logo} alt="Logo" className='h-8' />
            
          </div>

          <button className='bg-[#E5E5FF] text-[#7F4DFF] p-2 rounded w-[100px]'>Katalog</button>

          <div className='flex items-center border border-gray-300 rounded-full p-2'>
            <input type="text" placeholder="Search..." className='outline-none px-2 w-[300px]' />
            <FaSearch className='text-gray-500' />
          </div>

          <div className="flex space-x-5">
            <h1 className='flex items-center gap-3'><FaRegUser /> Kirish</h1>
            <h1 className='flex items-center gap-3'><FaRegHeart /> Saralanganlar</h1>
            <h1 className='flex items-center gap-3'><MdOutlineShoppingBag /> Savat</h1>

          </div>
        </nav>

        <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center space-x-6 text-gray-700 text-sm font-medium overflow-x-auto scrollbar-hide py-2">
          {navItems.map((item, index) => (
            <li
              key={index}
              className="hover:text-purple-600 cursor-pointer whitespace-nowrap"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </nav>
    </header>
  )
}

export default Header