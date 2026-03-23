import { createContext, useReducer } from "react";
// import { bookingReducer } from "../reducer/bookingReducer";
import { BookingReducer } from "../Reducer/BookingReducer";

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, dispatch] = useReducer(BookingReducer, []);

  return (
    <BookingContext.Provider value={{ bookings, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
};