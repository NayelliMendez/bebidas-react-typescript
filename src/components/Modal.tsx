import { Dialog, Transition } from '@headlessui/react';
import { Fragment, type JSX } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { Recipe } from '../types';

export default function Modal() {

  const modal = useAppStore((state) => state.Modal)
  const closeModal = useAppStore((state) => state.closeModal)
  const SelectedRecipe = useAppStore((state) => state.SelectedRecipe)
  const handleClickFavorite = useAppStore((state) => state.handleClickFavorite)
  const favoriteExist = useAppStore((state) => state.favoriteExist)

  const renderIngredients = () => {
    const ingredientes: JSX.Element[] = []
    for (let i = 1; i < 7; i++) {
      const Ingredient = SelectedRecipe[`strIngredient${i}` as keyof Recipe]
      const Measure = SelectedRecipe[`strMeasure${i}` as keyof Recipe]
      if (Ingredient && Measure) {
        ingredientes.push(
          <li key={i} className='font-normal'>
            {Ingredient} - {Measure}
          </li>
        )
      }
    }

    return ingredientes
  }
  return (
    <>
      <Transition appear show={modal} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-70" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto ">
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
                <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6" >
                  <Dialog.Title as="h3" className="text-gray-900 text-4xl font-extrabold my-5 text-center">
                    {SelectedRecipe.strDrink}
                  </Dialog.Title>
                  <img
                    className='mx-auto w-96'
                    src={SelectedRecipe.strDrinkThumb}
                    alt={SelectedRecipe.strDrink}
                  />
                  <Dialog.Title as="h3" className="text-gray-900 text-2xl font-extrabold my-5">
                    {renderIngredients()}

                  </Dialog.Title>
                  <Dialog.Title as="h3" className="text-gray-900 text-2xl font-extrabold my-5">
                    <p className='text-lg'>{SelectedRecipe.strInstructions}</p>
                  </Dialog.Title>
                  <div className='flex justify-between gap-4'>
                    <button 
                    type='button' 
                    className='bg-gray-600 w-full p-2 rounded-md text-white uppercase hover:bg-gray-700'
                    onClick={closeModal}>
                      Cerrar
                    </button>
                    <button 
                    type='button' 
                    className='bg-orange-500 w-full  p-2 rounded-md text-white uppercase hover:bg-orange-600'
                    onClick={() => handleClickFavorite(SelectedRecipe) }>
                      {favoriteExist(SelectedRecipe.idDrink) ? 'Eliminar de favorito' : 'Agregar a favorito'  }
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}