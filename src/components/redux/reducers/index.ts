// third-party
import { combineReducers } from 'redux';

// project import
import userAuth from './user';
import page from './page';
import signalSlice from './signal';
// ==============================|| COMBINE REDUCERS ||============================== //

const reducers = combineReducers({ userAuth, page, signalSlice });
export type RootState = ReturnType<typeof reducers>;

export default reducers;
