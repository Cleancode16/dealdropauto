'use client'
import { FormEvent, Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { X } from 'lucide-react';
import { Tag } from 'lucide-react'
import { Mail } from 'lucide-react';
import { addUserEmailToProduct } from '@/lib/actions';
interface Props{
  productId:string
}
const Modal = ({productId}:Props) => {
  let [isOpen, setIsOpen] = useState(false)
  const [isSubmitting,setIsSubmitting]=useState(false)
  const [email,setEmail]=useState('');
  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)
  const handleSubmit=async (e:FormEvent<HTMLFormElement>)=>{
   e.preventDefault();
   setIsSubmitting(false)
   await addUserEmailToProductcd(productId,email)
   setIsSubmitting(false)
   setEmail('');
   closeModal()
  }

  return (
    <div>
      <button
        type="button"
        className="bg-white text-black font-semibold py-1 px-2 rounded-md"
        onClick={openModal}
      >
        Track
      </button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          {/* Overlay */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
          </Transition.Child>

          {/* Modal content wrapper */}
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform rounded-2xl bg-white p-6 text-left shadow-xl transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-medium leading-6 text-gray-900 flex justify-between items-center"
                  >
                    <div className='flex gap-2'>
                      
                    <Tag className='text-blue-400' size={32}/>
                   <h1> Deal <span className='text-blue-500 font-bold'>Drop</span></h1>
                    </div>
                  <button
                    className="mt-4 bg-black text-white px-3 py-1 rounded-md top-0 right-0"
                    onClick={closeModal}
                  >
                    <X/>
                  </button>
                  </Dialog.Title>
                  <p className="mt-2 text-sm text-gray-800">
                   Stay updated with product pricing alerts right in your inbox!
                  </p>
                  <p className='text-gray-400 text-xs'>Never Miss a bargain again with our Timely alerts!</p>
                  <form className='flex flex-col -5' onSubmit={handleSubmit}>
                   <label htmlFor="email" className='text-sm font-medium text-gray-700 mt-1 '>
                    Email address
                   </label>
                   <div className='flex items-center '>         
                    <Mail className='mr-2 text-neutral-800 font-bold' size={48}/>        <input type="text" className='bg-white rounded-sm py-1 flex-1 px-2 text-neutral-600 placeholder:text-neutral-600 border-1 border-neutral-500' value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    placeholder='Enter Your Email' />
                   </div>
                  <button type='submit' className='bg-black text-white my-1 py-1 rounded-sm'>
                    
                    {isSubmitting?'Submitting...':'Track'}
                  </button>
                  </form>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}

export default Modal
