import { legacy_createStore as createStore, combineReducers } from 'redux';
import superheroReducer from './superheroSlice';

const rootReducer = combineReducers({
  superhero: superheroReducer,
});

export const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
