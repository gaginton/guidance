import React from 'react';
import { Button } from 'react-bootstrap';

const EMAIL_HREF =
    'mailto:guyginton@gmail.com?subject=' + encodeURIComponent('Hi Guy!') +
    '&body=' + encodeURIComponent('[Referred by guidancespace.com]');

function ConnectButton() {
    return (
        <div className="container space-evenly pad-bottom connect-buttons">
            <Button className="connect-btn" variant="outline-dark" size="lg" href={EMAIL_HREF}>
                Email Me
            </Button>
            <Button
                className="connect-btn"
                variant="outline-dark"
                size="lg"
                href="https://www.linkedin.com/in/guyginton/"
                target="_blank"
                rel="noopener noreferrer"
            >
                LinkedIn
            </Button>
        </div>
    );
}

export default ConnectButton;
