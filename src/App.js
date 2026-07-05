
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import NotFound from './components/NotFound';
import ProtectRoute from './components/ProtectedRoute';
import ReferralItem from './components/ReferralItem'
import './App.css';
import Home from './components/Home';
const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={LoginForm} />
      <ProtectRoute exact path="/" component={Home} />
      <ProtectRoute exact path="/referral/:id" component={ReferralItem}/>
      <Route component={NotFound} />
    </Switch>
  </BrowserRouter>
);

export default App;
