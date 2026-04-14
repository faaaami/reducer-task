import React from "react";
import { createStore, combineReducers } from "redux";

// 🔹 Counter Reducer
const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return { count: state.count - 1 };

    default:
      return state;
  }
};

// 🔹 User Reducer
const userReducer = (state = { name: "" }, action) => {
  switch (action.type) {
    case "SET_NAME":
      return { name: action.payload };

    default:
      return state;
  }
};

// 🔹 Combine Reducers
const rootReducer = combineReducers({
  counter: counterReducer,
  user: userReducer,
});

// 🔹 Create Store
const store = createStore(rootReducer);

function App() {
  // Force re-render when state changes
  const [state, setState] = React.useState(store.getState());

  React.useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Example</h1>

      {/* Counter Section */}
      <h2>Count: {state.counter.count}</h2>
      <button onClick={() => store.dispatch({ type: "INCREMENT" })}>
        Increment
      </button>
      <button onClick={() => store.dispatch({ type: "DECREMENT" })}>
        Decrement
      </button>

      {/* User Section */}
      <h2>User: {state.user.name}</h2>
      <button
        onClick={() =>
          store.dispatch({ type: "SET_NAME", payload: "Famil" })
        }
      >
        Set Name
      </button>
    </div>
  );
}

export default App;