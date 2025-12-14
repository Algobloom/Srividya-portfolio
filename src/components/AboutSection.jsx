import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () =>{
    return ( <section id="about" className="py-24 px-4 relative"> 
    {" "}
    <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                <h3 className="text-2xl font-semibold">
                    Curious Web Developer & Learner</h3>

                <p className="text-muted-foreground">
                   As a web development enthusiast, I enjoy creating clean and interactive
                   interfaces while continuously improving my technical skills.
                </p>

                <p className="text-muted-foreground">
                   I’m passionate about creating elegant solutions to complex problems,
                   constantly learning new technologies, and seeking opportunities to grow as
                   a developer while contributing to meaningful projects.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                    <a href="#contact" className="cosmic-button">
                        {" "}
                        Get In Touch
                    </a>


                    {/* RESUME */}
                    <a href="https://drive.google.com/file/d/1T1FebI0AQVtabBvZYKOkCJ0oL2JPDyNT/view?usp=sharing"
                     className="px-6 py-2 rounded-full border-primary text-primary hover:bg-primary/10 transistion-colors duration-300">
                        Download CV

                    </a>

                </div>

            </div>

            <div className="grid grid-cols-1 gap-6">
                <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <Code className="h-6 w-6 text-primary" />
                        </div> 
                        <div className="text-left">
                            <h4 className="font-semibold text-lg"> Web Development</h4>
                            <p className="text-muted-foreground">
                             I Create responsive web applications by combining creativity and logic using modern technologies.
                            </p>
                        </div>
                    </div>
                </div>


                <div className="gradient-border p-4 card-hover">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <User className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-left">
                            <h4 className="font-semibold text-lg"> About Me</h4>
                            <p className="text-muted-foreground">
                            I work with HTML, CSS, JavaScript, React, and Git to build clean and efficient web applications.
                            </p>
                        </div>
                    </div>
                </div>


                
                <div className="gradient-border p-4 card-hover">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <Briefcase className="h-6 w-6 text-primary" />
                        </div> 
                         <div className="text-left">
                            <h4 className="font-semibold text-lg">Tools & Skills</h4>
                            <p className="text-muted-foreground">
                              I build web applications using HTML, CSS, JavaScript, React, Node.js, and Python, with GitHub for version control.

                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </section>
    );
};
