import api from "./api.js";

export const ACTION_TYPES = {
  REQUEST: "TEMPLATE_REQUEST",
  FAILURE: "TEMPLATE_FAILURE",
  CREATE: "CREATE",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
  FETCH_ALL: "FETCH_ALL"
};

const errorMessage = err =>
  (err.response && err.response.data && err.response.data.message) ||
  "Impossible de joindre le serveur (http://localhost:4000).";

// Lance la requête, renvoie la promesse pour que l'appelant puisse enchaîner.
const run = (dispatch, request, onData) => {
  dispatch({ type: ACTION_TYPES.REQUEST });
  return request()
    .then(res => {
      onData(res.data);
      return res.data;
    })
    .catch(err => {
      dispatch({ type: ACTION_TYPES.FAILURE, error: errorMessage(err) });
      throw err;
    });
};

export const fetchAll = () => dispatch =>
  run(dispatch, () => api.Template().fetchAll(), data =>
    dispatch({ type: ACTION_TYPES.FETCH_ALL, payload: data })
  ).catch(() => {});

export const create = data => dispatch =>
  run(dispatch, () => api.Template().create(data), res =>
    dispatch({ type: ACTION_TYPES.CREATE, payload: res })
  );

export const update = (id, data) => dispatch =>
  run(dispatch, () => api.Template().update(id, data), res =>
    dispatch({ type: ACTION_TYPES.UPDATE, payload: res })
  );

export const Delete = id => dispatch =>
  run(dispatch, () => api.Template().delete(id), res =>
    dispatch({ type: ACTION_TYPES.DELETE, payload: res })
  );
