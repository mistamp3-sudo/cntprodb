import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import DiscoverPage from './components/DiscoverPage';
import NetworkPage from './components/NetworkPage';
import NewsPage from './components/NewsPage';
import ReviewsPage from './components/ReviewsPage';
import AdvertisersPage from './components/AdvertisersPage';
import JobsPage from './components/JobsPage';
import CreatePage from './components/CreatePage';
import ProfilePage from './components/ProfilePage';
import MerchPage from './components/MerchPage';
import SubscriptionPage from './components/SubscriptionPage';
import RoomsPage from './components/RoomsPage';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onViewChange={setCurrentView} />;
      case 'discover':
        return <DiscoverPage />;
      case 'network':
        return <NetworkPage onViewChange={setCurrentView} />;
      case 'news':
        return <NewsPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'advertisers':
        return <AdvertisersPage />;
      case 'jobs':
        return <JobsPage />;
      case 'create':
        return <CreatePage />;
      case 'profile':
        return <ProfilePage />;
      case 'merch':
        return <MerchPage />;
      case 'subscription':
        return <SubscriptionPage />;
      case 'rooms':
        return <RoomsPage />;
      default:
        return <HomePage onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;