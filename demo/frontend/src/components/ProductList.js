import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

// ✅ IMPORT ALL IMAGES (EXACT MATCH)
import camera from "../images/Camera.jpg";
import charger from "../images/Charger.jpg";
import coolingPad from "../images/Cooling Pad.jpg";
import hardDisk from "../images/Hard Disk.jpg";
import laptopBag from "../images/Laptop Bag.jpg";
import laptop from "../images/Laptop.jpg";
import printer from "../images/Printer.jpg";
import powerbank from "../images/Powerbank.jpg";
import ram from "../images/RAM.jpg";
import router from "../images/Router.jpg";
import speaker from "../images/Speaker.jpg";
import ssd from "../images/ssd.jpg";
import tablet from "../images/Tablet.jpg";
import usbCable from "../images/USB cable.jpg";
import watch from "../images/Watch.jpg";
import webcam from "../images/Webcam.jpg";

// ✅ IMAGE MAP (MATCH BACKEND NAMES EXACTLY)
const imageMap = {
  Camera: camera,
  Charger: charger,
  "Cooling Pad": coolingPad,
  "Hard Disk": hardDisk,
  "Laptop Bag": laptopBag,
  Laptop: laptop,
  Printer: printer,
  "Power Bank": powerbank,
  RAM: ram,
  Router: router,
  Speaker: speaker,
  SSD: ssd,
  Tablet: tablet,
  "USB Cable": usbCable,
  "Smart Watch": watch,
  Webcam: webcam
};

function ProductList({ addToCart, search }) {
  const [products, setProducts] = useState([]);

  // ✅ FETCH PRODUCTS
  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // ✅ SEARCH FILTER
  const filtered = search
    ? products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : products;

  return (
    <div className="container mt-4">
      <h2>Products</h2>

      <div className="row">
        {filtered.map(p => (
          <div className="col-md-3 mb-4" key={p.id}>
            <div className="card shadow text-center p-3 h-100">

              {/* ✅ IMAGE */}
              <img
                src={imageMap[p.name]}
                alt={p.name}
                className="img-fluid mb-2"
                style={{ height: "150px", objectFit: "contain" }}
              />

              <h5>{p.name}</h5>
              <h6 className="text-success">₹{p.price}</h6>
              <p>Stock: {p.quantity}</p>

              <button
                className="btn btn-warning"
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center">No products found</p>
      )}
    </div>
  );
}

export default ProductList;