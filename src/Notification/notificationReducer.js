export function notificationReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return state + 1;
    case "CLEAR":
      return 0;
    default:
      return state;
  }
}
