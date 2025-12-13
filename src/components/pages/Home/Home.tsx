import React, { useEffect } from 'react'
import { chanePage, getFilmListThunk } from '../../../store/slices/filmsSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'

import "./Home.css"

const imgUrl = "https://image.tmdb.org/t/p/w200/"
export const Home = () => {
    const {films,page} = useAppSelector((state) => state.filmsData)

    const dispatch = useAppDispatch()


    useEffect(() => {
        window.scrollTo(0,0)
        dispatch(getFilmListThunk(page))      
    },[page])

  return (
    <div className='home'>
        {
            films.map((film) => {
                return (
                    <div className='films'>
                        <h3>{film.title}</h3>
                        <img src={imgUrl + film.poster_path}/>
                    </div>
                )
            })
        }
        <button onClick={() => dispatch(chanePage())}>NextPage</button>
    </div>
  )
}
