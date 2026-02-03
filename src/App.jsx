import { useState } from 'react'

import './App.css'
import { Search } from './components/Search';
import { Todos } from './components/Todos';



export default function App() {
  return (
    <div className='w-full h-screen grid grid-rows-[100px_auto] grid-cols-[20px_auto_20px] bg-zinc-950 text-zinc-100'>
      <section className="row-start-1 col-start-2 flex items-center justify-center
                      max-w-[518px] min-w-[400px] mx-auto
                      border-b border-zinc-800">
        {/* <Search /> */}
            <h1 className="text-xl font-semibold tracking-wide">Todos</h1>

      </section>
      <section className='row-start-2 col-start-2
                      max-w-[518px] min-w-[400px] mx-auto'>
        <Todos />
      </section>
      
      
    </div>

)}

