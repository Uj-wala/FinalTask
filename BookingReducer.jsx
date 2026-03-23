export const BookingReducer = (state, action) => {
  switch (action.type) {
     case "ADD_BOOKING":
      return [...state, action.payload];
    case "REMOVE_BOOKING":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
};