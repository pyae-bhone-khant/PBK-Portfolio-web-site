  import { Link } from "react-router-dom" 

   
   export default function Home() {
    return (
        <div className="flex flex-grow items-center justify-center py-12 px-6">
        <div className="max-w-2xl space-y-6 text-center"> 
            <img src="./src/Image/img.png" alt="MY-profile-photo" className="h-40 w-40 rounded-full mx-auto" /> 
            <h2 className="text-4xl font-bold">Pyae Bhone Khant</h2>
            <p className="text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores praesentium libero odit id soluta blanditiis voluptate reiciendis con
                sequuntur, numquam veniam. Et accusamus, elig
                endi quas vitae veniam tempore laudantium excepturi do
                sloremque.</p> 
            <div className="flex justify-center gap-4"> 
                <Link to="/project" className ="rounded bg-primary py-2 px-6 hover:opacity-80 text-background transition">Project</Link>
     
              <Link to="/contact"  className ="rounded border border-primary py-2 px-6 hover:bg-primary hover:text-background transition">Contact</Link>

            </div>
        </div>
        </div>
    )
}