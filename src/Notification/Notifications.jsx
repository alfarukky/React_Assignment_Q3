import { useReducer } from "react";
import { notificationReducer } from "./notificationReducer";

export default function Notifications() {
  const [count, dispatch] = useReducer(notificationReducer, 0);

  return (
    <>
      <p>Notifications: {count}</p>
      <button onClick={() => dispatch({ type: "ADD" })}>Add</button>
      <button onClick={() => dispatch({ type: "CLEAR" })}>Clear</button>
    </>
  );
}
