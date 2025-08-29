import navi from '../data/global_navi.json';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Hd = ({leng, setLeng}) => {
    return (
        <header className="fixed-top py-3 bg-white border-bottom">
            <div className="container d-flex gap-4">
                <h1 className="h3 m-0">로고</h1>
                <nav>
                    <ul className='d-flex gap-3'>
                        {
                            navi[leng]["menu"].map((v, i) => <li key={i}>
                                <Link to={v.to}>{v.text}</Link>
                            </li>)
                        }
                    </ul>
                </nav>
                <ul className='d-flex gap-3 ms-auto'>
                    {
                      navi[leng]["langButtons"].map((v, i) => (
                        <li key={i}>
                          <Link
                            to={v.to}
                            onClick={() => setLeng(v.lang)}
                            className="px-3 py-1 bg-gray-200 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-300 transition duration-300"
                          >
                            {v.text}
                          </Link>
                        </li>
                      ))
                    }
                </ul>
            </div>
        </header>
    );
}
export default Hd;