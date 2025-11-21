import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";

export default function Header() {
    return(
        <header>
            <Container >
                {/* Logo */}
                <Logo />
                {/* NavButton */}
                <HeaderMenu />
                {/* NavAdmin */}
            </Container>
        </header>
    )
}