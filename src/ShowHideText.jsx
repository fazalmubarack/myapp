import React, { useState } from 'react'

const ShowHideText = () => {
    const [text, setText] = useState("Hello React Learner 👋")
    const [button, setButton] = useState("Hide Text")

    function hideText() {
        if (text == "") {
            setText("Hello React Learner 👋")
            setButton("Hide Text")
        } else {
            setText("")
            setButton("show text")
        }
    }



    return (
        <div>
            <h2> {text}</h2>
            <button onClick={hideText}>{button}</button>


        </div>
    )
}

export default ShowHideText
