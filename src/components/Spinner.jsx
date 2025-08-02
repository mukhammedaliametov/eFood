import React, {useState, useEffect} from 'react';
import { ImSpinner8 } from "react-icons/im";

const Spinner = () => {
    const [hide, setHide] = useState(false);

    useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

    return (
        <div className={`${hide ? 'hidden' : 'flex'} fixed top-0 left-0 z-[998] w-full h-full bg-[#EFEFFD] justify-center items-center`} >
            <div className='text-[80px] text-[#FF6838] animate-spin'>
                <ImSpinner8 />
            </div>
        </div>
    );
};

export default Spinner;