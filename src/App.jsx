import './App.css';
import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Add } from './component/Add';
import { Detail } from './component/Details';

function App() {
  const [product, setProduct] = useState([])
  const [obj, setObj] = useState([])

  const [prof, setProf] = useState([])
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products/categories")
      .then(res => {
        console.log(res);
        setProduct([...res.data])
      }).catch(console.log)
  }, [])
  return (
    <div className='container'>
      <div className='row'>

        <div className='col border border-2'>
          <h1>Category</h1>
          <table className='table  table-primary table-bordered'>
            <thead>
              {product.map((elm, id) => {
                return (<tr style={{ fontSize: "35px", fontFamily: "cursive" }}
                  key={id}
                  onClick={() => axios.get(`https://fakestoreapi.com/products/category/${elm}`).
                    then(dec => {
                      console.log(dec);
                      setObj([...dec.data])
                    }).catch(console.log)}>
                  <td>{elm}</td>
                </tr>)
              })}
            </thead>
          </table>
        </div>
        <div className='col border border-2'>
          <Add  setProf={setProf} prof={prof} obj={obj} />
        </div>
        <div className='col border border-4'>
          <Detail prof={prof} setProf={prof} />
        </div>
      </div>
    </div>
  );
}
export default App;
