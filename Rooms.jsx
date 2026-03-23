import { useContext, useCallback } from "react";
import { BookingContext } from "../Context/BookingContext";
import "./Rooms.css";
import { useNavigate } from "react-router-dom";
import room1 from "../assets/room1.jpg";
import room2 from "../assets/room2.jpg";
import room3 from "../assets/room3.jpg";
// import room11 from "../assets/room11.jpg";
import room12 from "../assets/room12.jpg";
import room13 from "../assets/room13.jpg";
import room21 from "../assets/room21.jpg";
import room22 from "../assets/room22.jpg";
import room23 from "../assets/room23.jpg";
import room31 from "../assets/room31.jpg";
import room32 from "../assets/room32.jpg";
import room33 from "../assets/room33.jpg";



function Rooms() {
  const { dispatch } = useContext(BookingContext);
  const navigate = useNavigate();

  const rooms = [
    { id: 1, name: "Deluxe Room", price: 2000, img: room1 },
    { id: 2, name: "Suite Room", price: 4000, img: room2 },
    { id: 3, name: "Standard Room", price: 1000, img: room3 },
    { id: 1, name: "Deluxe Room", price: 2000, img: room12 },
    { id: 2, name: "Suite Room", price: 4000, img: room21 },
    { id: 3, name: "Standard Room", price: 1000, img: room31 },
    // { id: 1, name: "Deluxe Room", price: 2000, img: room11 },
    { id: 2, name: "Suite Room", price: 4000, img: room23 },
    { id: 3, name: "Standard Room", price: 1000, img: room33 },
    { id: 1, name: "Deluxe Room", price: 2000, img: room13 },
    { id: 2, name: "Suite Room", price: 4000, img: room22 },
    { id: 3, name: "Standard Room", price: 1000, img: room32 },
  ];

  const bookRoom = useCallback((room) => {
    dispatch({ type: "ADD_BOOKING", payload: room });
    navigate("/Payment");
  }, [dispatch]);
  

  return (
    <div className="rooms">
      <h2>Available Rooms</h2>

      <div className="grid">
        {rooms.map((room) => (
          <div className="card" key={room.id}>
            <img src={room.img} alt={room.name} />
            <h3>{room.name}</h3>
            <p>₹{room.price} / night</p>
            <button onClick={() => bookRoom(room)}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Rooms;