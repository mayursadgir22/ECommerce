import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { loadFavourites } from './src/store/favourites/actions';
// import { loadFavourites } from './src/store/favourites/actions';

const AppInit: React.FC = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadFavourites());
  }, [dispatch]);

  return <AppNavigator />;
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppInit />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;