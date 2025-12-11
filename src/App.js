import React, { useState, useEffect } from "react";
import './App.css'
const Imageapi = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("https://picsum.photos/v2/list")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setImages(data);
      });
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Random Image Gallery</h2>
      
      <form className="d-flex m-4" role="search">
  <input
    className="form-control me-2"
    type="search"
    placeholder="Search"
    aria-label="Search"
  />
  <button className="btn btn-outline-success" type="submit">
    Search
  </button>
</form>


      <div className="row g-4">
        {images.map((imag) => (
          <div className="col-lg-4 col-md-6 col-sm-12" key={imag.id}>
            <div className="card border-0">
              <img
                src={imag.download_url}
                alt="img display"
                className="card-img-top rounded image"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <p className="card-text text-truncate">{imag.author}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Imageapi;
