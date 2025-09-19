import React from 'react'

export default function Footer() {
  return (
    <div>
          {/* Footer */}
          <footer className="mt-auto bg-pink-600 text-white text-center py-4">
              <p>© {new Date().getFullYear()} CakeShop. All rights reserved.</p>
          </footer>
    </div>
  )
}
