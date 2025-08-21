import { useState } from "react"

function Car() {
    const [name, setName] = useState("Mustang");
    const [speed, setSpeed] = useState("280");
    const [color, setColor] = useState("ORANGE");

    const changeNameFunc = () => {
        setName ("BMW")
    }

    const changeSpeedFunc = () => {
        setSpeed (400)
    }

    const changeColorFunc = () => {
        setColor ("BLACK")
    }
  return (
    <div>
        <h1>Brand Name is {name}</h1>
        <h1>Speed is {speed}</h1>
        <h1>Color is {color}</h1>
        <button style = {{marginRight : "10px" }} onClick = {changeNameFunc}>ChangeName</button>
        <button style = {{marginRight : "10px" }} onClick = {changeSpeedFunc}>ChangeSpeed</button>
        <button style = {{marginRight : "10px" }} onClick = {changeColorFunc}>ChangeColor</button>
       
    </div>
  )
}

export default Car