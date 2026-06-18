import { Plus, StickyNote } from 'lucide-react'
import React from 'react'

const Header = ( { setShowAddNoteModal }: { setShowAddNoteModal: (open: boolean) => void; }) => {
    return (
        <div className='border-b border-athens-gray py-4'>
            <div className='flex justify-between items-center max-w-6xl m-auto'>
                <div className='flex items-center gap-3'>
                    <div className='bg-cornflower-blue w-10 h-10 flex justify-center items-center rounded-xl'>
                        <StickyNote className='text-white w-5 h-5' />
                    </div>
                    <div>
                        <h1 className='font-bold text-xl'>Notes</h1>
                        <p className='text-pale-sky text-sm'>Emmanuel Notes</p>
                    </div>
                </div>

                <button
                className='flex items-center justify-center gap-2 bg-cornflower-blue text-white shadow-sm font-medium text-sm rounded-md cursor-pointer px-4 py-2.5'
                onClick={() => setShowAddNoteModal(true)}
                >
                    <Plus className='h-4 w-4' />
                    Add Note
                </button>
            </div>
        </div>
    )
}

export default Header