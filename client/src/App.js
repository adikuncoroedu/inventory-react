import React, {useState, useEffect} from 'react';
import 'bootstrap/dist/css/bootstrap.css' 
import './App.css';
import axios from 'axios'

function App() {
  const [items, setItems] = useState([]);
  const URL = 'http://localhost:3000';

  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [price, setPrice] = useState(0)
  const [stock, setStock] = useState(0)

  const getItems = () =>{
    axios({
      method: 'GET',
      url: `${URL}/items`
    })

    .then(items =>{
      setItems(items.data)
    })

    .catch(err =>{
      console.log(err)
    })
  }

useEffect(()=>{
  getItems()
}, [])

const submitHandler = (e) => {
    e.preventDefault(); // Mencegah reload halaman
    axios({
      method: "POST",
      url: `${URL}/items`,
      data: {
        name,
        type,
        price: +price,
        stock: +stock
      }
    })
    .then(result => {
      console.log(result);
      getItems();
    })
    .catch(err => {
      console.log(err);
    })
  }

  const deleteHandler =(e, id) =>{
    e.preventDefault()
    axios({
    method: "DELETE",
    url: `${URL}/items/${id}`
  })
    .then(result => {
      console.log(result);
      // Panggil kembali getItems agar data di tabel terupdate otomatis
      getItems();
    })
    .catch(err => {
      console.log(err);
    });
};


  return (
    <div className="container">
      
      {/* header section */}
      <div className='row text-center'>
        <div className='col-12 bg-success text-white'>
          <h1>Inventory Aplication</h1>
        </div>
      </div>

      <div className='row'>
        {/* form input kolom sebelah kiri */}
        <div className='col-4'>
          <div className='row'>
            <div className='col-12'>
              <h3>Input Item</h3>
              <hr/>
            </div>
            <div className='col-12'>
             
              <form>
                <div className='mb-3'>
                  <label className='form-label'>Name</label>
                  <input 
                  type='text'
                  className='form-control' 
                  onChange={(e) => setName(e.target.value)}>
                  </input>
                </div>

                <div className='mb-3'>
                  <label className='form-label'>Type</label>
                  <input 
                  type='text' 
                  className='form-control'
                  onChange={(e) => setType(e.target.value)}>
                  </input>
                </div>

                <div className='mb-3'>
                  <label className='form-label'>Price</label>
                  <input 
                  type='text' 
                  className='form-control'
                  onChange={(e) => setPrice(e.target.value)}>
                  </input>
                </div>

                <div className='mb-3'>
                  <label className='form-label'>Stock</label>
                  <input 
                  type='text' 
                  className='form-control'
                  onChange={(e) => setStock(e.target.value)}>
                  </input>
                </div>
                <button onClick={(e)=>submitHandler(e)} type='submit' className= "btn btn-primary"> submit</button>
              </form>
            </div>
          </div>
        </div>
        
      {/* tampilan sebelah kanan  */}
      <div className='col-8'>
        <div className='row'>
          <div className='col-12'>
            <h3>List Items</h3>
            <hr/>
          </div>

          <div className='col-12'>
            <table className='table table-bordered tabel-hover'>
              <thead>
                <tr>
                  <th scope='col'>id</th>
                  <th scope='col'>Name</th>
                  <th scope='col'>Price</th>
                  <th scope='col'>Stock</th>
                </tr>
              </thead>
             
              <tbody>
                {
                  items.length !== 0 ?
                  items.map(item =>{
                    return(
                      <tr>
                        <td>{item.id}</td>
                        <td>{item.name} - <i>{item.type}</i></td>
                        <td>Rp. {item.price}</td>
                        <td>{item.stock}Pcs</td>
                        <td>
                          <button className='btn btn-sm btn-danger' 
                          onClick={(e)=> deleteHandler(e, item.id)}>Delete</button>
                        </td>
                      </tr>
                    )
                  }):
                  <p>There is no items</p>
                }
              </tbody>

            </table>
          </div>        
        </div>
      </div>
     
      </div>
    </div>
  );
}

export default App;