import React from 'react';
import { TypePhase, useTypedAboutMeText } from './useTypedAboutMeText'


type Props = {
    aboutMeText: string[]
}

const aboutMeText2 = [
    `.`,
    ` that balances my technical and social interests.`,
    ` where decisions are based on metrics, not stories.`,
    ` which promotes internal employees before hiring.`,
    ` where "Subject-matter Expertise" is rewarded.`
];

const PREFIX = 'I am searching for a job';
const longestEnding = aboutMeText2.reduce((a, b) => (b.length > a.length ? b : a));

export const AboutMeOverview = ({ aboutMeText }: Props) => {
    const { typedAboutMeText, selectedAboutMeText, phase, resume } =
        useTypedAboutMeText(aboutMeText2)

    const cursorClass = [
        phase !== TypePhase.Deleting ? 'end-cursor' : '',
        phase === TypePhase.Pausing ? 'blinking' : '',
    ].join(' ');

    return (
        <div className="container" onClick={resume}>
            <p className="about-me-overview" aria-label={PREFIX + selectedAboutMeText}>
                <span className="reserve" aria-hidden="true">{PREFIX}{longestEnding}|</span>
                <span className={cursorClass} aria-hidden="true">{PREFIX}{typedAboutMeText}</span>
            </p>
        </div>
    );
}
