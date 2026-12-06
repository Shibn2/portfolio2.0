import React, { useEffect, useRef, useState } from 'react';
import './app.scss';
import { BarChart, Contact, ExperienceCard2, FlyingBird, HomeBird, HomeFlower, HomeProfile, HomeTitle, NavWheel, TextContent } from 'himshi_ui';
import { experiences } from './content';


const App = () => {
    const [page, setPage] = useState("Experience");
    // const [scrollPercentage, setScrollPercentage] = useState(0)
    const scrollPanel = useRef<HTMLDivElement | null>(null);
    const handleNavClick = (e: React.MouseEvent<HTMLButtonElement>, page: string) => {
        setPage(page);
        console.log("test btn click...");
    }

    

    return <>
    <div className='app'  >
        <div className="home-title"><HomeTitle/></div>
        <section className="home-page">
            <div className="home-left-panel">
                <div className="home-flower"><HomeFlower/></div>
                <div className="home-bird"><FlyingBird/></div>
            </div>
            <div className="home-profile"><HomeProfile /></div>
        </section>
        <section className='experience-page'>
            {
                Object.entries(experiences)?.map(([expKey, experience], idx) => {
                    const ParagraphItem = () => <TextContent contents={experience?.exp}/>
                    const ProjectBarChart = () => <BarChart items={experience?.optionalBarItems} barHeight={30} inView/>
                    return <div className={`experience-card__wrapper ${(idx%2 === 0 ) ? 'experience-card__wrapper_left_align' : 'experience-card__wrapper_right_align'}`}><ExperienceCard2 optionalBarChild={<ProjectBarChart/>}  title={expKey} image={experience?.image} children={<ParagraphItem/>} subTitle={experience?.subTitle} barChartContentList={experience?.barChartContentList}  /></div>
                })
            }
        </section>
        <section>
            <Contact/>
        </section>
    </div>
    </>
}

export default App;``