import  { useEffect } from 'react'
import { getGenresThunk } from '../../../store/slices/genresSlice'
import { useAppDispatch,useAppSelector } from '../../../store/hooks'
useAppDispatch

export const Header = () => {
    const disptach = useAppDispatch()
const {isPending,genres} = useAppSelector((state) => state.genresData)
  console.log(genres[0]);
  
    useEffect(() => {
        disptach(getGenresThunk())
      
    },[])
  return (
    <>
    <h1>FilmsAPI</h1>
    <nav>

    </nav>
    </>
  )
}
