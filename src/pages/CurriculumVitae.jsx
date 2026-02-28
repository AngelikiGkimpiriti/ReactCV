import {datasets} from '../components/data/datasets_d'
import Datasets from '../components/cv/datasets_c'
import {education} from '../components/data/education_d'
import Education from '../components/cv/education_c'
import {experience} from '../components/data/experience_d'
import Experience from '../components/cv/experience_c'
import {languages} from '../components/data/languages_d'
import Languages from '../components/cv/languages_c'
import Description from '../components/cv/description_c'
import {tools} from '../components/data/tools_used_d'
import Tools from '../components/cv/tools_used_c'
import {projects} from '../components/data/projects_d'
import Projects from '../components/cv/projects_c'
import Navbar from '../components/home/Navbar'
import './currvi.css'

export default function CV() {
  
  return (  
    <div>
      <header>
        <Navbar/>
      </header>
      <main>

          <div className="cont">
          
          <div className="a">
          <Description/>
          <Projects deets={projects}/>
          </div>

          
          <div className="d">
          <div className="b">
          <Tools tools_p={tools} />
          </div>

          <div className="c">
          
          <Datasets dsets={datasets}/>
          <Languages langs={languages}/>      
          <Education edu={education}/>
          <Experience exper={experience}/>
          </div>
        </div>
        </div>
      </main>
    </div>
    
  );
}
