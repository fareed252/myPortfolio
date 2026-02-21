import React from 'react'
import { skillsdata } from './skillsdata';

const Skills = () => {
  console.log(skillsdata);
   return (
    <>
    <div className="skills">
       <h1>Skills</h1>
      <div className="container">
        {
          skillsdata.map((elem)=>{
            let{image,title,Description}=elem
            return(
              <>
              <div className="card">
                <div className="image"><img src={image} /></div>
                <div className="title">{title}</div>
                <div className="description">{Description}</div>

             </div>

              </>
            )

          })
        }
        
      </div>

     

    </div>


    </>
  );
}


export default Skills
        // <div className="cards">
        //      <h1>Animals Gallery</h1>
        //      <div className="container">
        //      {
        //         carddata.map((elem)=>{
        //             let{title,image,description}=elem;           
        //         return(
        //             <><div className="card">
        //                 <div className="title">{title}</div>
        //                 <div className="image"><img src={image}  /></div>
        //                 <div className="desc">{description}</div>
        //             </div>
        //             </>
        //         )     
        //     })
        //      }
        //      </div>
        // </div>