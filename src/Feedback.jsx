import React from "react";
import CallUs from "./CallUs";
// fragments are three types
// <></>
// <div></div>
// <React.Fragment></React.Fragment>

function Feedback()
{
    return(
        // <>
        //     <div className="app"> 
        //     <h1>Provides Feedback</h1>
        //     <hr/>
        //     <form>
        //      <input type="text" placeholder="Name  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Email  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Phone  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Rating  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Subject  *" />
        //      <br/><br/>
        //      <textarea type="text" placeholder="Comment  *"></textarea>
        //      <br/><br/>
        //      <input type="submit" value="Send"/>                        
        //      <input type="reset" value="Reset"/>                         
        //     </form>

        //     <CallUs /> 

        //     </div>
        // </>

        // <React.Fragment>
            
        //     <div className="app"> 
        //     <h1>Provides Feedback</h1>
        //     <hr/>
        //     <form>
        //      <input type="text" placeholder="Name  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Email  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Phone  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Rating  *" />
        //      <br/><br/>
        //      <input type="text" placeholder="Subject  *" />
        //      <br/><br/>
        //      <textarea type="text" placeholder="Comment  *"></textarea>
        //      <br/><br/>
        //      <input type="submit" value="Send"/>                        
        //      <input type="reset" value="Reset"/>                         
        //     </form>

        //     <CallUs /> 

        //     </div>
        
        // </React.Fragment>



         <div>
            
            <div className="app"> 
            <h1>Provides Feedback</h1>
            <hr/>
            <form>
             <input type="text" placeholder="Name  *" />
             <br/><br/>
             <input type="text" placeholder="Email  *" />
             <br/><br/>
             <input type="text" placeholder="Phone  *" />
             <br/><br/>
             <input type="text" placeholder="Rating  *" />
             <br/><br/>
             <input type="text" placeholder="Subject  *" />
             <br/><br/>
             <textarea type="text" placeholder="Comment  *"></textarea>
             <br/><br/>
             <input type="submit" value="Send"/>                        
             <input type="reset" value="Reset"/>                         
            </form>

            <CallUs /> 

            </div>
        
        </div>
    )
}
export default Feedback