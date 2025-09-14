import { createBrowserRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Home from '../pages/Home';
import About from '../pages/About';
import ProductList from '../pages/ProductList';
import Contact from '../pages/Contact';
import ProductDetail from '../pages/ProductDetail';
import TaskList from '../pages/TaskList';
import TaskDetail from '../pages/TaskDetail';
import NotFound from '../pages/NotFound';
import Login from '../pages/Login';
import Register from '../pages/Register';

const routers = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <Navbar />
        <Home />
      </>
    )
  },
  {
    path: '/about',
    element: (
      <>
        <Navbar />
        <About />
      </>
    )
  },
  {
    path: '/contact',
    element: (
      <>
        <Navbar />
        <Contact />
      </>
    )
  },
  {
    path: '/products',
    element: <ProductList />
  },
  {
    path: '/products/:id',
    element: <ProductDetail />
  },
  {
    path: '/task',
    element: <TaskList />
  },
  {
    path: '/task/:id',
    element: <TaskDetail />
  },
  {
    path: '*',
    element: <NotFound />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  }
]);

export default routers;
