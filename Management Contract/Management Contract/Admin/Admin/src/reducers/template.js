import { ACTION_TYPES } from "../actions/template";

const initialState = {
  list: [],
  loading: false,
  loaded: false,
  error: null
};

export const Template = (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.REQUEST:
      return { ...state, loading: true, error: null };
    case ACTION_TYPES.FAILURE:
      return { ...state, loading: false, error: action.error };
    case ACTION_TYPES.FETCH_ALL:
      return { ...state, loading: false, loaded: true, list: [...action.payload] };
    case ACTION_TYPES.CREATE:
      return { ...state, loading: false, list: [action.payload, ...state.list] };
    case ACTION_TYPES.UPDATE:
      return {
        ...state,
        loading: false,
        list: state.list.map(t => (t._id === action.payload._id ? action.payload : t))
      };
    case ACTION_TYPES.DELETE:
      return {
        ...state,
        loading: false,
        list: state.list.filter(t => t._id !== action.payload._id)
      };
    default:
      return state;
  }
};
