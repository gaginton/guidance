import React, { useState, useEffect, useRef } from 'react';
import './TwoTruthsAndAGoal.css';
import statementsList, { Statement } from './statementsList';

// How long the revealed answers stay up before the cards fade out,
// and how long that fade takes before the next round appears.
const REVEAL_MS = 1200;
const FADE_OUT_MS = 300;

type Snackbar = { text: string; kind: 'win' | 'lose' };

export default function TwoTruthsAndAGoal() {
    const [currentStatements, setCurrentStatements] = useState<Statement[]>([]);
    const [selected, setSelected] = useState<number | null>(null);
    const [leaving, setLeaving] = useState(false);
    const [round, setRound] = useState(0);
    const [snackbar, setSnackbar] = useState<Snackbar | null>(null);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const timers = useRef<number[]>([]);

    useEffect(() => {
        loadNewStatements();
        return () => timers.current.forEach(clearTimeout);
    }, []);

    const later = (fn: () => void, ms: number) => {
        timers.current.push(window.setTimeout(fn, ms));
    };

    const loadNewStatements = () => {
        const truths = statementsList.filter(s => s.type === 'truth');
        const goals = statementsList.filter(s => s.type === 'goal');

        const selectedTruths = shuffleArray(truths).slice(0, 2);
        const selectedGoal = shuffleArray(goals)[0];

        setCurrentStatements(shuffleArray([...selectedTruths, selectedGoal]));
        setSelected(null);
        setLeaving(false);
        setRound(r => r + 1);
    };

    const handleSelect = (index: number) => {
        if (selected !== null) return;
        const pickedGoal = currentStatements[index].type === 'goal';

        setSelected(index);
        setSnackbar(pickedGoal
            ? { text: 'You got it!', kind: 'win' }
            : { text: 'Nope, that one really happened.', kind: 'lose' });
        setSnackbarVisible(true);

        later(() => {
            setLeaving(true);
            setSnackbarVisible(false);
        }, REVEAL_MS);
        later(loadNewStatements, REVEAL_MS + FADE_OUT_MS);
    };

    const revealed = selected !== null;

    return (
        <div className="two-truths-container pad-bottom pad-top">
            <p className="game-title pad-bottom">
                Two of these are true. One is a goal I haven't reached yet.
                <br />Can you spot the <span style={{ color: '#2e7d32' }}>goal</span>?
            </p>

            <div className={`statements-container ${leaving ? 'leaving' : ''}`}>
                {currentStatements.map((statement, index) => {
                    const isGoal = statement.type === 'goal';
                    const classes = ['statement-card'];
                    if (revealed) classes.push(isGoal ? 'is-goal' : 'is-fact');
                    if (revealed && index === selected && !isGoal) classes.push('picked-wrong');

                    return (
                        <button
                            type="button"
                            key={`${round}-${index}`}
                            className={classes.join(' ')}
                            disabled={revealed}
                            onClick={() => handleSelect(index)}
                        >
                            {statement.text}
                            {revealed && (
                                <span className="statement-label">
                                    {isGoal ? 'Goal (not yet!)' : 'True'}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            <div
                className={`snackbar ${snackbar?.kind ?? ''} ${snackbarVisible ? 'show' : ''}`}
                role="status"
                aria-live="polite"
            >
                {snackbar?.text}
            </div>
        </div>
    );
}

const shuffleArray = <T,>(array: T[]): T[] =>
    array
        .map(a => ({ sort: Math.random(), value: a }))
        .sort((a, b) => a.sort - b.sort)
        .map(a => a.value);
