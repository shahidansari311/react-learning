import React, { useEffect } from 'react';

const Navbar = (props) => {
    useEffect(() => {
        alert("Color was changed")
    }, [props.color])

    return (
        <div>
            navbar hehe..{props.color}
        </div>
    )
}

export default Navbar
