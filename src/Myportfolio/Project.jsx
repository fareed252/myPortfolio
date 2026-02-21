import React from 'react'
import { projectdata } from './projectdata';

const Project = () => {
   return (
    <>
    <div className="projects">
      <h1>Projects</h1>
      <div className="container">
        {
          projectdata.map((elem,index)=>{
            let{id,image,title,web,source}=elem
            return(
              <>
              <div className="card">
                <div className="image"><img src={image} alt="" /></div>
                <div className="title">{title}
                  <div className="buttons">
                    <a href={web} target='_blank'>View web</a>
                    <a href={source} target='_blank'>View Source</a>
                    
                  </div>
                </div>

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

export default Project

// <section id="projects" className="section">
    //   <h2>Projects</h2>

    //   <div className="project-card">
    //     <h3>E-Commerce App</h3>
    //     <p>React-based shopping app with cart and payment integration.</p>
    //     <button className="btn">View Project</button>
    //   </div>

    //   <div className="project-card">
    //     <h3>Task Manager</h3>
    //     <p>Productivity app with CRUD operations and authentication.</p>
    //     <button className="btn">View Project</button>
    //   </div>

    // </section>