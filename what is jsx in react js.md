#  JavaScript Syntax Extension
1. jsx stands for  JavaScript Syntax Extension
2. jsx is used to create any component in javascript save as .jsx 
3. jsx is used to access html element in react js as jsx formate
4. jsx is access multiple html elements in react using Fragment <></> 
5. jsx return a single html elements 
6. jsx used html with all paired elements <br /> <hr/> <img/> <input/>
7. every html tags access in react js as jsx formate is paired tags

**examples**

**App.jsx**

import React from 'react'
function App()
{
    return <h1>Hi</h1>
}
export default App

**examples**

**Address.jsx**

import React from 'react'
function App()
{
    <>
     <div>
     <h1>About Us</h1>
     <h2>Contact Us</h2>
     <h3>Services Us</h3>
     <h4>Feedback Us</h4>
     <hr/>
     <h1>About Us</h1>
     <h2>Contact Us</h2>
     
     </div>
    </>
}
export default App
