import React from 'react';

type DividerProps = {
    children: React.ReactNode;
};

function Divider({ children }: DividerProps) {
    return (
        <div className="container">
            <div className="border" />
            <h2 className="divider-text">
                {children}
            </h2>
            <div className="border" />
        </div>
    );
};

export default Divider;
