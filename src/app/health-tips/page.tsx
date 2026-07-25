import React from 'react';
import HealthTipsBackground from './components/HealthTipsBackground';
import HealthTipsHeader from './components/HealthTipsHeader';
import WellnessTips from './components/WellnessTips';
import WhyTipsMatter from './components/WhyTipsMatter';
import TrustSection from './components/TrustSection';
import QuoteBanner from './components/QuoteBanner';
import BottomNav from '../home-page/components/BottomNav';

export default function HealthTipsPage() {
    return (
        <>
        <div className="screen-fixed">

            <HealthTipsBackground />

            <div
            style={{
                position: 'absolute',
                inset: 0,
                zIndex: 20,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
            }}
            >

                <HealthTipsHeader />


                {/* Scrollable content area */}
                <div
                className="ht-content"
                >

                    <div className="glass-card fade-in-up">

                        <div className="ht-main-grid">

                            <WellnessTips />


                            <div className="ht-right-column">

                                <WhyTipsMatter />

                                <TrustSection />

                            </div>


                        </div>


                        <QuoteBanner />


                    </div>


                </div>


                <BottomNav activePage="tips" />


            </div>

        </div>


        <style>{`

            .ht-content {

                flex:1;

                min-height:0;

                overflow-y:auto;

                overflow-x:hidden;

                padding:
                clamp(0.25rem,0.8vh,0.625rem)
                clamp(1rem,4vw,2.5rem);

                padding-bottom:
                calc(var(--nav-bottom) + 5rem);

                scrollbar-width:none;

            }


            .ht-content::-webkit-scrollbar {

                display:none;

            }



            .glass-card {

                min-height:100%;

                display:flex;

                flex-direction:column;

                gap:1rem;

                padding:
                clamp(0.75rem,2vw,1.5rem);

            }



            .ht-main-grid {

                display:grid;

                grid-template-columns:1.2fr 1fr;

                gap:
                clamp(0.75rem,2vw,1.25rem);

            }



            .ht-right-column {

                display:flex;

                flex-direction:column;

                gap:
                clamp(0.5rem,1.5vh,1.125rem);

            }




            /* MOBILE */

            @media(max-width:680px){

                .ht-content {

                    overflow-y:auto;

                    padding-left:0.75rem;

                    padding-right:0.75rem;

                }


                .ht-main-grid {

                    grid-template-columns:1fr;

                }


            }



            /* Desktop scaling */

            @media(min-width:1200px){

                .ht-content {

                    transform:scale(0.70);

                    transform-origin:top center;

                    margin-bottom:-30%;

                }

            }


        `}</style>

        </>
    );
}