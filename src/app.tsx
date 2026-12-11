import React, { useEffect, useRef, useState } from 'react';
import './app.scss';
import { BarChart, Contact, ExperienceCard2, FlyingBird, HomeBird, HomeFlower, HomeProfile, HomeTitle, NavWheel, TextContent } from 'himshi_ui';
import { education, experiences, keyAchievements, profile, skills } from './content';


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
            <div className="home-title"><HomeTitle /></div>
            <section className="home-page">
                <div className="home-left-panel">
                    <div className="home-flower"><HomeFlower /></div>
                    <div className="home-bird"><FlyingBird /></div>
                </div>
                <div className="home-profile"><HomeProfile /></div>
            </section>
            <section className='about' aria-labelledby='about-title'>
                <p className='about__eyebrow'>{profile.role} · {profile.location}</p>
                <h2 id='about-title' className='about__title'>About</h2>
                <p className='about__summary'>{profile.summary}</p>

                <h3 className='about__subtitle'>Key achievements</h3>
                <ul className='about__achievements'>
                    {keyAchievements.map((item) => (
                        <li key={item.label} className='achievement'>
                            <span className='achievement__metric'>{item.metric}</span>
                            <span className='achievement__label'>{item.label}</span>
                            <span className='achievement__detail'>{item.detail}</span>
                        </li>
                    ))}
                </ul>

                <h3 className='about__subtitle'>Skills</h3>
                <div className='about__skills'>
                    {skills.map((skill) => (
                        <div key={skill.group} className='skill-group'>
                            <h4 className='skill-group__title'>{skill.group}</h4>
                            <ul className='skill-group__list'>
                                {skill.items.map((item) => <li key={item} className='chip'>{item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>

                <p className='about__education'>{education.degree} · {education.school} · {education.years}</p>
            </section>
            <section className='experience-page' aria-label='Experience'>
                {
                    Object.entries(experiences)?.map(([expKey, experience], idx) => {
                        const ParagraphItem = () => <TextContent contents={experience?.exp} />
                        const ProjectBarChart = () => <BarChart items={experience?.optionalBarItems} barHeight={30} inView />
                        return <div key={expKey} className={`experience-card__wrapper ${(idx % 2 === 0) ? 'experience-card__wrapper_left_align' : 'experience-card__wrapper_right_align'}`}><ExperienceCard2 optionalBarChild={<ProjectBarChart />} title={experience.title} image={experience?.image} children={<ParagraphItem />} subTitle={experience?.subTitle} barChartContentList={experience?.barChartContentList} /></div>
                    })
                }
            </section>
            <section>
                <Contact />
            </section>
        </div>
    </>
}

export default App; ``