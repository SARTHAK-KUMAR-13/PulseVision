import React from 'react';
import SceneBackground from './components/SceneBackground';
import HomeHeader from './components/HomeHeader';
import HeroContent from './components/HeroContent';
import BottomNav from './components/BottomNav';
import LastScanCard from './components/LastScanCard';

export default function HomePage() {
    return (
        <div className="screen-fixed">
        {/* Full-screen illustrated scene */}
        <SceneBackground />

        {/* Grainy vintage overlay */}
        <div className="grainy-overlay" />

        {/* Vintage vignette */}
        <div className="vintage-vignette" />

        {/* Floating header */}
        <HomeHeader />

        {/* Hero text + CTAs — upper center */}
        <HeroContent />

        {/* Last scan summary — lower right */}
        <LastScanCard />

        {/* Bottom navigation */}
        <BottomNav activePage="home" />
        </div>
    );
}