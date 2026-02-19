export const ADD_TO_FAVOURITE = "ADD_TO_FAVOURITE";
export const REMOVE_FROM_FAVOURITE = "REMOVE_FROM_FAVOURITE";
export const ADD_QUERY = "ADD_QUERY";

export const GET_JOBS = "GET_JOBS";
export const GET_JOBS_ERROR = "GET_JOBS_ERROR";
export const GET_JOBS_LOADING = "GET_JOBS_LOADING";
const baseEndpoint = "https://strive-benchmark.herokuapp.com/api/jobs?search=";

export const addToFavouriteAction = function (data) {
  return {
    type: ADD_TO_FAVOURITE,
    payload: data,
  };
};

export const removeFromFavouriteAction = function (data) {
  return {
    type: REMOVE_FROM_FAVOURITE,
    payload: data,
  };
};

export const getJobsAction = function (query) {
  return async (dispatch, getState) => {
    console.log(getState());

    dispatch({ type: GET_JOBS_LOADING, payload: true });
    dispatch({ type: GET_JOBS_ERROR, payload: null });

    try {
      const res = await fetch(baseEndpoint + query + "&limit=20");
      if (!res.ok) throw new Error("Errore nel recupero jobs");

      const data = await res.json();

      dispatch({
        type: GET_JOBS,
        payload: data.data,
      });
    } catch (err) {
      console.log(err);
      dispatch({ type: GET_JOBS_ERROR, payload: err.message });
    } finally {
      dispatch({ type: GET_JOBS_LOADING, payload: false });
    }
  };
};
