import React from 'react';
import { Container, Nav, Navbar, Dropdown, DropdownButton } from 'react-bootstrap';

function NavbarComponent() {
    return (
        <Navbar collapseOnSelect style={{ background: "#DFA4C1", color: "white" }} fixed="top">
            <Container>
            <Navbar.Toggle aria-controls="navbarScroll" />
            <Navbar.Collapse id="navbarScroll">

                <Nav className="mr-auto">
                    <DropdownButton variant="none" id="dropdown-basic" title={
                        // The hidden longest item name makes the button exactly as wide as the menu.
                        <span className="projects-toggle-label">
                            <span>Projects</span>
                            <span className="reserve" aria-hidden="true">Wordley Durdley</span>
                        </span>
                    }>
                        <Dropdown.Item href="https://kingchill.com/" target="_blank" rel="noopener noreferrer">King Chill</Dropdown.Item>
                        <Dropdown.Item href="https://tryme.games/" target="_blank" rel="noopener noreferrer">Try Me!</Dropdown.Item>
                        <Dropdown.Item href="https://wordleydurdley.com/" target="_blank" rel="noopener noreferrer">Wordley Durdley</Dropdown.Item>
                        <Dropdown.Item href="https://playlocal.games/" target="_blank" rel="noopener noreferrer" disabled>Recess</Dropdown.Item>
                    </DropdownButton>
                </Nav>
            </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarComponent;
