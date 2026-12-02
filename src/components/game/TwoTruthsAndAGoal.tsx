import React, { useState, useEffect } from 'react';
import './TwoTruthsAndAGoal.css';
import statementsList, { Statement } from './statementsList';

export default function TwoTruthsAndAGoal() {
    const [currentStatements, setCurrentStatements] = useState<Statement[]>([]);
    const [selected, setSelected] = useState<number | null>(null);
    const [round, setRound] = useState(0);

    useEffect(() => {
        loadNewStatements();
    }, []);

    const loadNewStatements = () => {
        const truths = statementsList.filter(s => s.type === 'truth');
        const goals = statementsList.filter(s => s.type === 'goal');

        const selectedTruths = shuffleArray(truths).slice(0, 2);
        const selectedGoal = shuffleArray(goals)[0];

        setCurrentStatements(shuffleArray([...selectedTruths, selectedGoal]));
        setSelected(null);
        setRound(r => r + 1);
    };

    const revealed = selected !== null;
    const pickedGoal = revealed && currentStatements[selected].type === 'goal';

    return (
        <div className="two-truths-container pad-bottom pad-top">
            <p className="game-title pad-bottom">
                Two of these are true. One is a goal I haven't reached yet.
                <br />Can you spot the <span style={{ color: '#2e7d32' }}>goal</span>?
            </p>

            <div className="statements-container">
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
                            onClick={() => setSelected(index)}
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

            <div className="game-result" aria-live="polite">
                {revealed && (
                    <>
                        <p className={pickedGoal ? 'win' : 'lose'}>
                            {pickedGoal ? 'You got it!' : 'Nope, that one really happened.'}
                        </p>
                        <button type="button" className="next-round" onClick={loadNewStatements}>
                            Next round
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

const shuffleArray = <T,>(array: T[]): T[] =>
    array
        .map(a => ({ sort: Math.random(), value: a }))
        .sort((a, b) => a.sort - b.sort)
        .map(a => a.value);
