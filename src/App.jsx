import { Switch, Route, Router as WouterRouter } from "wouter";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProfileSetup from "./components/ProfileSetup";
import Home from "./Pages/Home";
import AddBook from "./Pages/AddBook";
import EditBook from "./Pages/EditBook";
import Favorites from "./Pages/Favourite";
import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/profile";
import NotFound from "./Pages/not-found";
import { getProfile } from "./utils/profile";

function App() {
  const [profile, setProfile] = useState(() => getProfile());
  const [showSetup, setShowSetup] = useState(() => !getProfile());

  useEffect(() => {
    if (!getProfile()) setShowSetup(true);
  }, []);

  function handleProfileComplete(newProfile) {
    setProfile(newProfile);
    setShowSetup(false);
  }

  function handleProfileUpdate(updated) {
    setProfile(updated);
    if (!updated) setShowSetup(true);
  }

  return (
    <WouterRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar profile={profile} />
        <main>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/add-book" component={AddBook} />
            <Route path="/edit/:id" component={EditBook} />
            <Route path="/favorites" component={Favorites} />
            <Route path="/dashboard" component={Dashboard} />
            <Route path="/profile">
              <Profile onProfileUpdate={handleProfileUpdate} />
            </Route>
            <Route component={NotFound} />
          </Switch>
        </main>
        {showSetup && (
          <ProfileSetup
            onComplete={handleProfileComplete}
            onSkip={() => setShowSetup(false)}
          />
        )}
      </div>
    </WouterRouter>
  );
}

export default App;