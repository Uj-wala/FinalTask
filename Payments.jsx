import { useNavigate } from "react-router-dom";

function Payments() {
  const navigate = useNavigate();

  const handlePayment = () => {
    alert("Payment Successful ✅");
    navigate("/bookings");
  
  const options = {
    key: "YOUR_KEY",
    amount: 2000 * 100,
    currency: "INR",
    name: "StayEase Hotel",
    description: "Room Booking",
    handler: function () {
      alert("Payment Successful ✅");
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Payment Page 💳</h2>

      <p>Select Payment Method</p>

      <button onClick={handlePayment}>Pay ₹2000</button>
    </div>
  );
}

export default Payments;