import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-dark-300 py-4'>
      <div className='container mx-auto px-6 text-center'>
        
        <p className='text-gray-400 text-sm'>
          ©{new Date().getFullYear()} Created By The Sunny. All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer