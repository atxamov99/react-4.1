// src/components/Footer.jsx
import { FaInstagram, FaTelegram, FaFacebook, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-700">
        {/* Biz haqimizda */}
        <div>
          <h3 className="font-semibold mb-3">Biz haqimizda</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-900">Topshirish punktlari</a></li>
            <li><a href="#" className="hover:text-gray-900">Vakansiyalar</a></li>
          </ul>
        </div>

        {/* Foydalanuvchilarga */}
        <div>
          <h3 className="font-semibold mb-3">Foydalanuvchilarga</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-900">Biz bilan bog‘lanish</a></li>
            <li><a href="#" className="hover:text-gray-900">Savol-Javob</a></li>
          </ul>
        </div>

        {/* Tadbirkorlarga */}
        <div>
          <h3 className="font-semibold mb-3">Tadbirkorlarga</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-900">Uzumda soting</a></li>
            <li><a href="#" className="hover:text-gray-900">Sotuvchi kabinetiga kirish</a></li>
            <li><a href="#" className="hover:text-gray-900">Topshirish punktini ochish</a></li>
          </ul>
        </div>

        {/* Ilovani yuklab olish va ijtimoiy tarmoqlar */}
        <div>
          <h3 className="font-semibold mb-3">Ilovani yuklab olish</h3>
          <div className="flex space-x-3 mb-4">
            <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Apple_logo_black.svg" alt="App Store" className="h-6" /></a>
            <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-6" /></a>
          </div>

          <h3 className="font-semibold mb-3">Uzum ijtimoiy tarmoqlarda</h3>
          <div className="flex space-x-4 text-2xl">
            <a href="#"><FaInstagram className="hover:text-pink-500" /></a>
            <a href="#"><FaTelegram className="hover:text-blue-400" /></a>
            <a href="#"><FaFacebook className="hover:text-blue-600" /></a>
            <a href="#"><FaYoutube className="hover:text-red-600" /></a>
          </div>
        </div>
      </div>

      {/* Pastki qism */}
      <div className="border-t text-xs text-gray-500 py-4 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex space-x-4 mb-2 md:mb-0">
          <a href="#" className="hover:text-gray-700">Maxfiylik kelishuvi</a>
          <a href="#" className="hover:text-gray-700">Foydalanuvchi kelishuvi</a>
        </div>
        <p>©2025 XX MCHJ «UZUM MARKET». STIR 309376127. Barcha huquqlar himoyalangan</p>
      </div>
    </footer>
  );
}
