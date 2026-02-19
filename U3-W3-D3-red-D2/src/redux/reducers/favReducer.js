import { ADD_TO_FAVOURITE, REMOVE_FROM_FAVOURITE } from "../actions/actions";

const initialState = {
  content: [],
};

const favReducer = (currentState = initialState, action) => {
  switch (action.type) {
    case ADD_TO_FAVOURITE:
      if (currentState.content.includes(action.payload)) {
        return currentState;
      }
      return {
        ...currentState,
        content: [...currentState.content, action.payload],
      };

    case REMOVE_FROM_FAVOURITE:
      return {
        ...currentState,
        content: currentState.content.filter((name) => name !== action.payload),
      };

    default:
      return currentState;
  }
};

export default favReducer;
