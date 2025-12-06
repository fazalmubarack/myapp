import React, { useState } from 'react'

const CharacterCounter = () => {
    const MAX=200;
    const[text, setText]=useState("");

    function handleChange(e){
        const value=e.target.value;
        if(value.length <= MAX){
            setText(value);
        }
    }
  return (
    <div>
      <h3>Character Counter</h3>
      <textarea
      value={text}
      onChange={handleChange}
      maxLength={MAX}
      rows="5"
      cols="50"
      placeholder='Type your text here...'>

      </textarea>
      <p>{text.length} / {MAX}charaters</p>
    </div>
  )
}

export default CharacterCounter
