import React, { useEffect } from 'react'
import { useState } from 'react'
import './Cards.css'
import blog from '../assets/blog1.jpg'


const Crads = () => {
    const [page, setPage] = useState(1)
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)

    const perpage = 6;
    const start = page * perpage;
    //    console.log(start);
    const show = data.slice(start, start + perpage); // 6 cards arry
    //    console.log(show);

    const nextpage = () => {
        setPage(page + 1)
    }

    const prevpage = () => {
        setPage(page - 1)
    }

    useEffect(() => {
        setLoading(true);
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(data => { setData(data); setLoading(false) })
    }, [])

    const deletecard = (id) => {

        setData(prev => {
            const newdata = prev.filter((item) => item.id !== id)
            console.log(newdata);
            console.log(id);

            if (newdata.length <= start && page > 1) {
                setPage(page - 1)
            }

            return newdata;
        })

    }

    if (loading) {
        return <h1 className='loder'>Loading...</h1>
    }

    return (
        <div className='main'>
            <div className='container' >
                {show.map((item) => (
                    <div key={item.id} className='cards'>
                        <span onClick={() => deletecard(item.id)}>X</span>
                        <h1>{item.title.slice(0, 30)}...</h1>
                        <p>{item.body}...</p>
                        <p className='date'>Sat 14 Feb 2026 | 6:00 PM</p>
                        <img src={blog} alt="no images " />
                    </div>
                ))}

            </div>
            <div className='buttondiv'>
                <button onClick={prevpage}>Prev</button>
                <button onClick={nextpage}>Next</button>
            </div>
        </div>
    )
}

export default Crads;