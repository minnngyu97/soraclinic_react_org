import React, {useState} from 'react';
import Hd from './Hd';
import Ft from './Ft';
import Quick from './Quick';

const Layout = ({ children }) => {
    const [leng, setLeng] = useState("kr");
  return (
    <>
      <Hd leng={leng} setLeng={setLeng} />
      <main className='pt-5 mt-5'>{children}</main>
      <Quick />
      <Ft />
    </>
  );
};

export default Layout;