import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Card = (props) => {
  const img_url="https://image.tmdb.org/t/p/w500"
  const navTo = useNavigate();
  const viewDetails = (id) => {
    navTo(`/movies/${id}`);
  }
  return (
    <div className='col-sm-12 col-md-6 col-lg-4 p-3'>
    <div className="card">
      <img src={img_url + props.item.poster_path} style={{height: '300px'}} className='card-img-top' alt="" />
      <div className='card-body'>
        <h5 className="card-title overflow-hidden" style={{height: '50px'}}>{props.item.title}</h5>
        <p className="card-text overflow-hidden" style={{height: '150px'}}>{props.item.overview}</p>
        <a href="#" className='btn btn-primary' onClick={()=>{viewDetails(props.item.id)}}>view details</a>
      </div>
    </div>
    </div>
  )
}
