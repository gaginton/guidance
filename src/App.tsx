import React from 'react';
import './App.css';

import NavbarComponent from './components/navbar/Navbar';
import Main from './components/main/Main';
import Timeline from './components/timeline/Timeline';
import Title from './components/title/Title';
import Divider from './components/divider/Divider';
import ConnectButton from './components/connect-button/ConnectButton';
import { AboutMeOverview } from './components/about-overview/AboutMeOverview';
import ProjectsOverview from './components/project-overview/ProjectsOverview';
import HobbiesOverview from './components/hobies-overview/HobiesOverview';
import FooterComponent from './components/footer/Footer';
import TwoTruthsAndAGoal from './components/game/TwoTruthsAndAGoal';

export type HomeProps = {
  aboutMeText: string[]
}

const App = ({ aboutMeText }: HomeProps) => (
  <div className="App">
    <NavbarComponent />
    <Main>
      <div className="hero container">
        <Title />
        <ConnectButton />
      </div>
      <Divider >Game: 2 Truths and 1 Goal</Divider>
      <TwoTruthsAndAGoal />
      <Divider >Objectives</Divider>
      <AboutMeOverview
        aboutMeText={aboutMeText}
      />
      <Divider >Projects</Divider>
      <ProjectsOverview />
      <Divider >Experience</Divider>
      <Timeline />
      <Divider >Hobbies</Divider>
      <HobbiesOverview />
    </Main>
    <FooterComponent />
  </div >
);

export default App;