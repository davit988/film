import { useEffect, useState } from "react";
import { getGenresThunk } from "../../../store/slices/genresSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { changetext } from "../../../store/slices/filmsSlice";

export const Header = () => {
  const dispatch = useAppDispatch();
  const { genres } = useAppSelector((state) => state.genresData);
  const { searchText } = useAppSelector((state) => state.filmsData);
  const [isOpen,setIsOpen] = useState(false)

  useEffect(() => {
    dispatch(getGenresThunk());
  }, []);
  useEffect(() => {
    if(searchText.length >= 2){
      setIsOpen(true)
    }else{
      setIsOpen(false)
    }
  } ,[])

  return (
    <header>
      <h1>Filmp API</h1>
      <nav>
        {genres.map((gener) => {
          return <button>{gener.name}</button>;
        })}
      </nav>
      <div>
        <input
          value={searchText}
          onChange={(e) => dispatch(changetext(e.target.value))}
        />
        {
          isOpen && <div className="modal">
ds
          </div>
        }
      </div>
    </header>
  );
};


