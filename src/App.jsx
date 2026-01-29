
import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  
  const [books, setBooks] = useState([])
  const getBooks = async ()=>{
    const res = await axios.get(`https://www.dbooks.org/api/recent`)
    setBooks(res.data.books)
  }
  useEffect(()=>{
    getBooks()
  }, [])
  return (

    <>
      
        <ul className="container">
          { books.map(books=>{
            return <li key={books.id}>
                <img src={books.image} alt="" />
                <h2>{books.title}</h2>
                <p>{books.subtitle}</p>
                <p>{books.authors}</p>
                <a href={books.url}></a>
            </li>
          })}
        </ul>
        
    </>
  )
}

export default App
