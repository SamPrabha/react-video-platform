import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Header } from './Components/Header';
import { BodyContainer } from './Components/BodyContainer';
import { Provider } from 'react-redux';
import store from './Utils/store';
import { MainContainer } from './Components/MainContainer';
import { WatchVideo } from './Components/WatchVideo';
import { MemoRefCallBack } from './Components/MemoRefCallBack';
import { ThemeProvider } from './Utils/ThemeContext';

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <BodyContainer />,
    children: [
      {
        path: '/',
        element: <MainContainer />
      },
      {
        path: 'watch',
        element: <WatchVideo />
      },
      {
        path: 'otherHooks',
        element: <MemoRefCallBack />
      }
    ]
  }
])


function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <div className="App">
          <Header />
          <RouterProvider router={appRouter} />
        </div>
      </ThemeProvider>
    </Provider>
  );
}


export default App;
