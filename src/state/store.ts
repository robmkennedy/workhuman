import { configureStore } from '@reduxjs/toolkit';
import { initialDeckState, challengeSlice } from '@features/challenge/state/challengeSlice';
import { challengeApiSlice } from '@features/challenge/state/challengeApiSlice';
import { throttle } from '@utils/throttle';
import { loadState, saveState } from '@utils/localStorage';

// The key used for the app data in local Storage.
const LOCAL_STORAGE_KEY = 'my-app';

// The root reducer for the store.
const rootReducer = {
    [challengeSlice.reducerPath]: challengeSlice.reducer,
    [challengeApiSlice.reducerPath]: challengeApiSlice.reducer
};

const persistedState = loadState(LOCAL_STORAGE_KEY) || initialDeckState;

/**
 * Set up the redux store. This automatically sets up the redux thunk middleware. We also add
 * the middleware for querying the test API.
 */
export const store = configureStore({
    reducer: rootReducer,
    preloadedState: { [challengeSlice.reducerPath]: persistedState[challengeSlice.reducerPath] },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([challengeApiSlice.middleware])
});

/**
 * Subscribe to updates to the store. When an update occurs, we persist only the deck to local storage.
 * These updates can happen quickly, therefore we throttle the persist function.
 */
store.subscribe(
    throttle(() => {
        const objectToPersist = {
            [challengeSlice.reducerPath]: store.getState()[challengeSlice.reducerPath]
        };
        console.log(objectToPersist);
        saveState(LOCAL_STORAGE_KEY, objectToPersist);
    }, 1000)
);

// Infer the `RootState` type from the store itself. The inferred RootState type is based on the root reducer.
export type RootState = ReturnType<typeof store.getState>;

// Infer the type of the dispatch function. Call this AppDispatch as recommended by redux toolkit.
export type AppDispatch = typeof store.dispatch;
