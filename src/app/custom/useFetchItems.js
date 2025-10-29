import { useContext, useEffect, useReducer, useState } from 'react';
import { useAuth } from '../providers/auth';
import { ItemsContext } from '../providers/ItemsContext';


function reducer (state, action) {
    switch (action.type) {
    case 'DELETE':
        return state.filter((elem)=>{
            return elem.id !== action.payload.id;
        });

    case 'UPDATE':
        return state.map((elem)=>{
            if (elem.id == action.payload.id){
                return {...elem, ...action.payload.body};
            };
            return elem;
        });

    case 'CREATE':
      console.log('CREATE', action.payload.body)
        return [...state, action.payload.body];

    case 'SET':
        return action.payload.body;

    default:
        return state
    }
}

function useFetchItems(url, method = 'GET') {
  const {myUserId} = useAuth()
  const [loading, setLoading] = useState(true)
  const [state, dispatch] = useReducer(reducer, [])


  useEffect(() => {
    updateData();
  }, [myUserId])

  async function updateData() {
      try{
        const res = await fetch(url,
          { 
            method: method,
            headers: {
              'Content-Type': 'application/json'
            }
          })
        const resp = await res.json()
        dispatch({type:'SET', payload: {body: resp}})
        setLoading(false)

      }catch(error){
        console.log(error)
      }
  }

  return [state, dispatch, updateData, loading];
}

export {useFetchItems}