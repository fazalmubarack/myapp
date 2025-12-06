import React, { useState } from 'react'

const Color = () => {

    const [color, setColor] = useState("green")

    function changeColor() {
        setColor("red")
    }

    return (


        <div>
            <span> {color}</span>
            <button onClick={changeColor}>change</button>

        </div>
    )
}

export default Color
