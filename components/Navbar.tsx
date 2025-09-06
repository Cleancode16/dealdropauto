import React from 'react'
import Link from 'next/link'
import { Tags, Heart, Search, User } from 'lucide-react'

const navIcons = [
  { Icon: Search, alt: 'search' },
  { Icon: Heart, alt: 'heart' },
  { Icon: User, alt: 'user' },
]

const Navbar = () => {
  return (
    <header className="w-full">
      <nav className="flex justify-between items-center px-6 md:px-20 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Tags size={32} className="text-blue-400 mr-2" />
          <h1 className="flex gap-2 text-xl">
            Deal<span className="text-blue-400 font-bold">Drop</span>
          </h1>
        </Link>

        {/* Icons */}
        <div className="flex items-center gap-6">
          {navIcons.map(({ Icon, alt }) => (
            <Icon
              key={alt}
              size={32}
              className="text-gray-600 hover:text-blue-500 transition-colors cursor-pointer"
            />
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
