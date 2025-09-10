import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { api } from "../../api";

export const CardDetails = () => {
  const { id } = useParams();
  const navTo = useNavigate();
  const goBack = () => {
    navTo(-1);
  };

  let [arr, setArr] = useState({});
  const img_url = "https://image.tmdb.org/t/p/w500";

  const getApiData = async () => {
    try {
      const res = await api.get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=058f75afa21641054bcf023d4c808c06&language=en-US`
      );
      setArr(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Axios error:", error);
    }
  };

  useEffect(() => {
    getApiData();
  }, [id]);

  return (
    <div className="p-3 container mx-auto row">
      <div className="col-6">
        {arr.poster_path && (
          <img
            src={`${img_url}${arr.poster_path}`}
            className="card-img-top w-100"
            alt={arr.title}
          />
        )}
      </div>
      <div className="col-6">
        <div className="card-body">
          <h5 className="card-title">{arr.title}</h5>
          <p className="card-text">{arr.overview}</p>
          <button className="btn btn-primary" onClick={goBack}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};
