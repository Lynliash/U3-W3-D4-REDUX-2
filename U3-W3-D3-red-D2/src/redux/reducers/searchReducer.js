import { GET_JOBS, GET_JOBS_ERROR, GET_JOBS_LOADING } from "../actions/actions";

const initialState = {
  content: [],
  isLoading: false,
  error: null,
};

const searchReducer = (currentState = initialState, action) => {
  switch (action.type) {
    case GET_JOBS:
      return {
        ...currentState,
        content: action.payload,
      };

    case GET_JOBS_LOADING:
      return {
        ...currentState,
        isLoading: action.payload,
      };

    case GET_JOBS_ERROR:
      return {
        ...currentState,
        error: action.payload,
      };

    default:
      return currentState;
  }
};

export default searchReducer;
