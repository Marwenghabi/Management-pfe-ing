import api from "./api.js";

export const ACTION_TYPES = {
    CREATE: 'CREATE',
    UPDATE: 'UPDATE',
    DELETE: 'DELETE',
    FETCH_ALL: 'FETCh_ALL'
}
export const fetchAll = (dispatch) => {
    api.Template().fetchAll()
        .then(res => {

            dispatch({
                type: 'ACTION_TYPES.FETCH_ALL',
                payload: res.data
            })

        })
        .catch(err => console.log(err))

}

export const create  = (data , onSuccess)=> dispatch => {
    api.Template().create(data)
    .then(res => {
        dispatch ({
            type : ACTION_TYPES.CREATE,
            payload :res.data 
        })
       onSuccess()
    })
    .catch(err => console.log(err))
}
export const update = (id ,data , onSuccess)=> dispatch => {
    api.Template().put(id,data)
    .then(res => {
        dispatch ({
            type : ACTION_TYPES.UPDATE,
            payload :res.data 
        })
        onSuccess()
    })
    .catch(err => console.log(err))
}
export const Delete = (id , onSuccess)=> dispatch => {
    api.Template().delete(id)
    .then(res => {
        dispatch ({
            type : ACTION_TYPES.DELETE,
            payload :res.data 
        })
        onSuccess()
    })
    .catch(err => console.log(err))
}




